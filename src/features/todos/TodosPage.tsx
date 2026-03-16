import { useSelector } from "react-redux";
import { useLoadTodos } from "./hooks/useLoadTodos"
import type { RootState } from "../../store/store";
import Loading from "../../shared/Loading";
import { selectPaginatedTodos, selectTotalTodosPages } from "../../store/todos/todosSelectors";

export default function TodosPage(){
    useLoadTodos();
    const {isLoading, error} = useSelector((state: RootState)=> state.todos)
    const todos = useSelector((state: RootState)=> selectPaginatedTodos(state))
    const pages = useSelector((state: RootState)=> selectTotalTodosPages(state))


    if(isLoading) return <Loading/>;
    if(error) return <h1>{error}</h1>

    return (
        <>
            <h1>Todos {pages}</h1>
            {todos.map(el=> <h1>{el.title} - {el.completed ? "Completed" : "Pending"} {el.userId}</h1>)}
        </>
    )
}