import { useSelector } from "react-redux"
import type { RootState } from "../../../../store/store"
import { selectPaginatedTodos } from "../../../../store/todos/todosSelectors"
import { Space, Table } from "antd"

const { Column } = Table;

type DataType = {
    key: React.Key;
    title: string;
    status: string;
}

export default function TableTodos(){
    const todos = useSelector((state: RootState)=> selectPaginatedTodos(state))
        // const pages = useSelector((state: RootState)=> selectTotalTodosPages(state))

    const data: DataType[] = todos.map(t=> ({key: t.id, title: t.title, status: t.completed ? "Completed" : "Pending"}))

    return (
        <Table<DataType> 
            dataSource={data} 
            pagination={false} 
            bordered={true} 
            style={{margin: "2rem"}}
            sticky={true}
        >
            <Column  title="Title" dataIndex="title" key="title" />
            <Column title="Status" dataIndex="status" key="status" />
            
            <Column
                title="Action"
                key="action"
                render={(_, record: DataType) => (
                    <Space size="medium">
                        <a>Invite</a>
                        <a>Delete</a>
                    </Space>
                )}
            />
        </Table>
    )
}