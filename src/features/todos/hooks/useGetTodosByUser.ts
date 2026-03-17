import { useEffect, useState } from "react";
import axios from "axios";
import { apiClient, TODOS_EP } from "../../../api/client";
import type { TodoT } from "../types";


export const useGetTodosByUser = (userId: number) => {
    const [todos, setTodos] = useState<TodoT[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        const controller = new AbortController();

        const fetchTodos = async () => {
            setIsLoading(true);

            try {
                const res: {data: TodoT[]} = await apiClient.get(`${TODOS_EP}?userId${userId}`, {
                    signal: controller.signal,
                });

                setTodos(res.data);
            } catch (error) {
                if (!axios.isCancel(error)) {
                    setError("Failed to fetch Todos!");
                }
            }finally{
                setIsLoading(false)
            }
        };

        fetchTodos();

        return () => {
            controller.abort();
        };
    
    }, [userId]);

    return {todos, isLoading, error};
};