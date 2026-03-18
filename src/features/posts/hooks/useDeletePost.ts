import { useState } from "react";
import type { PostsDispatchT } from "../types";
import { apiClient, USER_POSTS_EP } from "../../../api/client";

export default function useDeletePost(dispatch: PostsDispatchT) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deletePost = async (postId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      await apiClient.delete(`${USER_POSTS_EP}asd/${postId}`);

      dispatch({
        type: "DELETE_POST",
        payload: postId,
      });
    } catch {
      setError("Failed to delete post!");
    } finally {
      setIsLoading(false);
    }
  };

  const removeDeleteErr = ()=>setError(null);

  return { deletePost, isLoading, error, removeDeleteErr };
}