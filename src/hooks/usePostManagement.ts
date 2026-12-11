"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { PostStatusChangeTarget } from "@/components/pages/dashboard/posts/ChangePostStatusDialog";
import type { ManagedPost } from "@/components/pages/dashboard/posts/postPermissions";
import { POST_STATUS_ACTIONS } from "@/components/pages/dashboard/posts/postStatusActions";
import { useChangePostStatus } from "@/hooks/api/useChangePostStatus";
import { dashboardQueryKey } from "@/hooks/api/useDashboardOverview";
import { postsQueryKey } from "@/hooks/api/useDashboardPosts";
import { useDeletePost } from "@/hooks/api/useDeletePost";
import { postBySlugQueryKey } from "@/hooks/api/usePostBySlug";
import { usePublishDraft } from "@/hooks/api/usePublishDraft";
import { handleApiError } from "@/lib/api/errorHandler";
import { PostStatus, type ChangePostStatusAction } from "@/types/api/post";

type UsePostManagementOptions = {
  onDeleted?: () => void;
};

export function usePostManagement({
  onDeleted,
}: UsePostManagementOptions = {}) {
  const queryClient = useQueryClient();
  const {
    mutate: changeStatus,
    isPending: isChangingStatus,
    variables: statusVariables,
  } = useChangePostStatus();
  const {
    mutate: publishDraft,
    isPending: isPublishing,
    variables: publishingId,
  } = usePublishDraft();
  const {
    mutate: removePost,
    isPending: isDeleting,
    variables: deletingId,
  } = useDeletePost();

  const [statusChange, setStatusChange] =
    useState<PostStatusChangeTarget | null>(null);
  const [postToDelete, setPostToDelete] = useState<ManagedPost | null>(null);

  const busyPostId = isChangingStatus
    ? statusVariables?.postId
    : isPublishing
      ? publishingId
      : isDeleting
        ? deletingId
        : undefined;

  const invalidateLists = () => {
    queryClient.invalidateQueries({ queryKey: postsQueryKey });
    queryClient.invalidateQueries({ queryKey: dashboardQueryKey });
  };

  const refreshPosts = (post: ManagedPost) => {
    invalidateLists();
    queryClient.invalidateQueries({ queryKey: postBySlugQueryKey(post.slug) });
  };

  // Refetching a deleted post would only produce a NOT_FOUND on a page that
  // is about to be left.
  const refreshAfterDelete = (post: ManagedPost) => {
    invalidateLists();
    queryClient.invalidateQueries({
      queryKey: postBySlugQueryKey(post.slug),
      refetchType: "none",
    });
  };

  const requestStatusChange = (
    post: ManagedPost,
    action: ChangePostStatusAction,
  ) => setStatusChange({ post, action });

  const requestDelete = (post: ManagedPost) => setPostToDelete(post);

  const closeStatusChange = () => setStatusChange(null);

  const closeDelete = () => setPostToDelete(null);

  const confirmStatusChange = () => {
    if (!statusChange) return;

    const { post, action } = statusChange;

    changeStatus(
      { postId: post.id, action },
      {
        onSuccess: () =>
          toast.success(POST_STATUS_ACTIONS[action].successMessage),
        onError: handleApiError,
        onSettled: () => refreshPosts(post),
      },
    );
  };

  const publish = (post: ManagedPost) => {
    publishDraft(post.id, {
      onSuccess: (data) =>
        toast.success(
          data.status === PostStatus.Published
            ? "Post published."
            : "Post submitted for review.",
        ),
      onError: handleApiError,
      onSettled: () => refreshPosts(post),
    });
  };

  const confirmDelete = () => {
    if (!postToDelete) return;

    const post = postToDelete;

    removePost(post.id, {
      onSuccess: () => {
        toast.success("Post deleted.");
        onDeleted?.();
      },
      onError: handleApiError,
      onSettled: () => refreshAfterDelete(post),
    });
  };

  return {
    busyPostId,
    statusChange,
    postToDelete,
    requestStatusChange,
    requestDelete,
    closeStatusChange,
    closeDelete,
    confirmStatusChange,
    confirmDelete,
    publish,
  };
}
