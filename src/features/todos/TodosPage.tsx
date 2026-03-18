import { useLoadTodos } from "./hooks/useLoadTodos"
import FilterTodos from "./coponents/filter/FilterTodos";
import TableTodos from "./coponents/tableTodos/TableTodos";
import { Divider } from "antd";
import { ScheduleOutlined } from "@ant-design/icons";


export default function TodosPage(){
    useLoadTodos();

    return (
        <>
            <Divider style={{ borderColor: '#722ed188' }}>
                <h1 style={{color: "#722ed1", margin: "1rem"}}>All Tasks <ScheduleOutlined /></h1>
            </Divider>
            <FilterTodos />
            <TableTodos/>
        </>
    )
}