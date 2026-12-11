import { Pencil, Send, Share2 } from "lucide-react";
import type {
  ManagedPost,
  PostPermissions,
} from "@/components/pages/dashboard/posts/postPermissions";
import { PostRowActions } from "@/components/pages/dashboard/posts/PostRowActions";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import type {
  ChangePostStatusAction,
  GetPostBySlugResponse,
} from "@/types/api/post";

type PostAuthorBarProps = {
  post: GetPostBySlugResponse;
  // Null for visitors who are not signed in.
  permissions: PostPermissions | null;
  isBusy: boolean;
  onShare: () => void;
  onPublish: (post: ManagedPost) => void;
  onChangeStatus: (post: ManagedPost, action: ChangePostStatusAction) => void;
  onDelete: (post: ManagedPost) => void;
};

export function PostAuthorBar({
  post,
  permissions,
  isBusy,
  onShare,
  onPublish,
  onChangeStatus,
  onDelete,
}: PostAuthorBarProps) {
  // Publishing has its own primary button, so the menu never repeats it.
  const menuPermissions = permissions
    ? { ...permissions, canPublish: false }
    : null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-y py-4">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-zero/15 text-indigo-zero flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold">
          {post.authorFullName.charAt(0).toUpperCase()}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium">{post.authorFullName}</span>
          {post.updatedAt && (
            <span className="text-slate-zero text-xs">
              Updated {formatDate(post.updatedAt)}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onShare}>
          <Share2 className="size-4" />
          Share
        </Button>

        {permissions?.canPublish && (
          <Button size="sm" onClick={() => onPublish(post)} disabled={isBusy}>
            <Send className="size-4" />
            Publish
          </Button>
        )}

        {permissions?.canEdit && (
          <Button
            variant="outline"
            size="sm"
            disabled
            title="Editing is coming soon"
          >
            <Pencil className="size-4" />
            Edit
          </Button>
        )}

        {menuPermissions &&
          (menuPermissions.statusActions.length > 0 ||
            menuPermissions.canDelete) && (
            <PostRowActions
              post={post}
              permissions={menuPermissions}
              isBusy={isBusy}
              showView={false}
              onChangeStatus={onChangeStatus}
              onPublish={onPublish}
              onDelete={onDelete}
            />
          )}
      </div>
    </div>
  );
}
