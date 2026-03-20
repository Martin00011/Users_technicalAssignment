import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import { fetchTodos } from "../../../store/todos/todosThunks";
import { todosSelectors } from "../../../store/todos/todosSlice";


export const useLoadTodos = () => {
    const todos = useSelector(todosSelectors.selectAll);
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        if(todos.length > 0) return
        dispatch(fetchTodos())
    }, [ dispatch, todos.length ]);
};