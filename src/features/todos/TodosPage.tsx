import { useSelector } from "react-redux";
import { useLoadTodos } from "./hooks/useLoadTodos"
import type { RootState } from "../../store/store";
import Loading from "../../shared/components/Loading";
import FilterTodos from "./coponents/filter/FilterTodos";
import TableTodos from "./coponents/tableTodos/TableTodos";


export default function TodosPage(){
    useLoadTodos();
    const {isLoading} = useSelector((state: RootState)=> state.todos)

    if(isLoading) return <Loading/>;

    return (
        <>
            <FilterTodos />
            <TableTodos/>
        </>
    )
}