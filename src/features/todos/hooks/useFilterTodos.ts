import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store/store";
import { resetFilters, setFilters, setTodosIsLoading } from "../../../store/todos/todosSlice";
import type { TodosFiltersT } from "../types";

export default function useFilterTodos(){
    const filters = useSelector((state: RootState)=>state.todos.filters);
    const dispatch = useDispatch();


    const fakeFallbackLoading = ()=>{
        dispatch(setTodosIsLoading(true))
        setTimeout(()=>dispatch(setTodosIsLoading(false)), 300)
    }

    const filterByUserId = (userId: TodosFiltersT["userId"], userName: string)=>{
        dispatch(setFilters({...filters, userId, userName}));
        fakeFallbackLoading();
    }

    const filterByStatus = (status: TodosFiltersT["status"])=>{
        dispatch(setFilters({...filters, status}));
        fakeFallbackLoading();
    }

    const filterByTitle = (title: TodosFiltersT["title"])=>{
        dispatch(setFilters({...filters, title}));
        fakeFallbackLoading();
    }

    const resetAllFilters = ()=>{
        dispatch(resetFilters());
        fakeFallbackLoading();
    }


    return {filterByUserId, filterByStatus, filterByTitle, resetAllFilters}
}