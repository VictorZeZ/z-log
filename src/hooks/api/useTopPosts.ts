import { useQuery } from "@tanstack/react-query";
import { getAllPublishedPosts } from "@/lib/api/post";
import { PostSortBy } from "@/types/api/post";

export function useTopPosts(pageSize: number) {
  return useQuery({
    queryKey: ["posts", "top", pageSize],
    queryFn: () => getAllPublishedPosts(pageSize, 1, PostSortBy.MostViewed),
  });
}
