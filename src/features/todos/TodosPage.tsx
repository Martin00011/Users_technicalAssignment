import { useSelector } from "react-redux";
import { useLoadTodos } from "./hooks/useLoadTodos"
import type { RootState } from "../../store/store";
import Loading from "../../shared/components/Loading";
import FilterTodos from "./coponents/filter/FilterTodos";
import TableTodos from "./coponents/tableTodos/TableTodos";


export default function TodosPage(){

    useLoadTodos();
    const {isLoading, error} = useSelector((state: RootState)=> state.todos)

    if(isLoading) return <Loading/>;
    if(error) return <h1>{error}</h1>

    return (
        <>
            <FilterTodos />
            <TableTodos/>
        </>
    )
}