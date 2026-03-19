import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../../../store/store"
import { selectFilteredTodos } from "../../../../store/todos/todosSelectors"
import { Button, Table, type TableProps } from "antd"
import { createStaticStyles } from "antd-style";
import { updateStatus } from "../../../../store/todos/todosSlice";
import type { TablePaginationPlacement } from "antd/es/table/interface";
import ErrorAlert from "../../../../shared/components/ErrorAlert";
import TableHeader from "./TableHeader";



export default function TableTodos(){
    const {isLoading, error, filters} = useSelector((state: RootState)=> state.todos);
    const todos = useSelector((state: RootState)=> selectFilteredTodos(state));
    const dispatch = useDispatch();
    
    const dataSource: DataType[] = todos.map(t=> ({
        key: t.id, 
        title: t.title, 
        status: t.completed ? "Completed" : "Pending", 
        action: <Button color="purple" variant="text" onClick={()=>dispatch(updateStatus(t.id))}>{t.completed ? "Set As Pending" : "Set As Completed"}</Button>}
    ));

    const tableProps = {
        columns,
        dataSource,
        classNames,
        pagination: { pageSize: 10, simple: true, placement: ["bottomCenter" as TablePaginationPlacement], showSizeChanger: false },
        sticky: true
    }

    if(error)return <ErrorAlert description={error} />

    return (
        <div className="table-container">
            <Table<DataType>
                {...tableProps}
                styles={stylesFn}
                title={() => <TableHeader userName={filters.userName} todosCount={todos.length}/>}
                size="large"
                bordered={true}
                loading={isLoading}
            />
        </div>
    )
}




type DataType = {
    key: React.Key;
    title: string;
    status: string;
}

const columns: TableProps<DataType>['columns'] = [
  { title: 'Title', dataIndex: 'title', key: 'title' },
  { title: 'Status', dataIndex: 'status', key: 'status' },
  { title: 'Action', dataIndex: 'action', key: 'action' },
];

///Styles

const classNames = createStaticStyles(({ css }) => ({
  root: css`
    color: #e0e0e0;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  `,
}));


const stylesFn: TableProps<DataType>['styles'] = {
      root: {
        color: '#e0e0e0',
        borderRadius: 8,
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
      },
      title: {
        backgroundImage: 'linear-gradient(90deg, #722ed1, #8b38ff)',
        color: '#fff',
        fontSize: '1.25rem',
        fontWeight: 600,
        padding: '12px 16px',
      },
      header: {
        cell: {
          fontWeight: 600,
          fontSize: '0.95rem',
          color: '#722ed1',
          padding: '12px 16px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        },
      },
      pagination: {
        root: {
          padding: 10,
        },
        item: {
          color: '#722ed1',
        },
      },
};

