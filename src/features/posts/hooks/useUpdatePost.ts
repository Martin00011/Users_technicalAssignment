import { useState } from "react";
import type { PostsDispatchT, PostT } from "../types";
import { apiClient, USER_POSTS_EP } from "../../../api/client";
import axios from "axios";

export default function useUpdatePost(dispatch: PostsDispatchT) {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const mutatePost = async (data: PostT) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await apiClient.post<PostT>(
        `${USER_POSTS_EP}?userId=${data.userId}`,
        data
      );

      //Mutation of return data is necessary because after post request, serever returns new ID: 101
      dispatch({ type: "UPDATE_POST", payload: {...res.data, id: data.id} });
    } catch (err) {
      if (!axios.isCancel(err)) {
        setError("Failed to update post!");
        return 
      }
      setError("Something went wrong!")
    } finally {
      setIsLoading(false);
    }
  };

  const removeUpdateErr = () => setError(null);

  return { mutatePost, isLoading, error, removeUpdateErr };
}