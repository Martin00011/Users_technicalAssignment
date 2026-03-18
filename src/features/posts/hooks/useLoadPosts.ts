import { useEffect, useState } from "react";
import type { PostsDispatchT, PostT } from "../types";
import { apiClient, USER_POSTS_EP } from "../../../api/client";
import axios from "axios";


export const useLoadPosts = (userId: string, dispatch: PostsDispatchT ) => {
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        const controller = new AbortController();

        const fetchPosts = async () => {
            setIsLoading(true);
            try {
                const res = await apiClient.get<PostT[]>(`${USER_POSTS_EP}?userId=${userId}`, {
                    signal: controller.signal,
                });

                dispatch({ type: "SET_POSTS", payload: res.data });
            } catch (error) {
                if (!axios.isCancel(error)) {
                    setError("Failed to fetch Posts!");
                    return
                }
                // setError("Something went wrong!");

            } finally {
                setIsLoading(false);
            }
        };

        fetchPosts();

        return () => {
            controller.abort();
        };
    
    }, [userId, dispatch]);

    return { isLoading, error};
};