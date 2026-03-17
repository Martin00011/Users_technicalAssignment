import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store/store";
import { resetFilters, setFilters } from "../../../store/todos/todosSlice";
import type { TodosFiltersT } from "../types";

export default function useFilterTodos(){
    const filters = useSelector((state: RootState)=>state.todos.filters);
    const dispatch = useDispatch();

    const filterByUserId = (userId: TodosFiltersT["userId"])=>{
        dispatch(setFilters({...filters, userId}))
    }

    const filterByStatus = (status: TodosFiltersT["status"])=>{
        dispatch(setFilters({...filters, status}))
    }

    const filterByTitle = (title: TodosFiltersT["title"])=>{
        dispatch(setFilters({...filters, title}))
    }

    const resetAllFilters = ()=>{
        dispatch(resetFilters());
    }


    return {filterByUserId, filterByStatus, filterByTitle, resetAllFilters}
}