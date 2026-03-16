import { useEffect } from "react";
import axios from "axios";
import { apiClient, TODOS_EP } from "../../../api/client";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import { setTodos, setTodosError, setTodosIsLoading } from "../../../store/todos/todosSlice";
import type { TodoT } from "../types";


export const useLoadTodos = () => {
    const currentTodos = useSelector((state:RootState)=>state.todos.todos)
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        if(currentTodos.length > 0) return;

        const controller = new AbortController();

        const fetchTodos = async () => {
            dispatch(setTodosIsLoading(true));

            try {
                const res: {data: TodoT[]} = await apiClient.get(TODOS_EP, {
                    signal: controller.signal,
                });

                dispatch(setTodos(res.data));
            } catch (error) {
                if (!axios.isCancel(error)) {
                    dispatch(setTodosError("Failed to fetch Todos!"));
                }
            }finally{
                dispatch(setTodosIsLoading(false))
            }
        };

        fetchTodos();

        return () => {
            controller.abort();
        };
    
    }, [currentTodos.length, dispatch]);
};