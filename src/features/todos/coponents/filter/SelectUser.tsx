import { Divider, Select } from "antd";
import useFilterTodos from "../../hooks/useFilterTodos";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../store/store";

export default function SelectUser(){
    const { filterByUserId } = useFilterTodos();
    const users = useSelector((state: RootState)=>state.users.users);
    const filters = useSelector((state: RootState)=>state.todos.filters);
    

    const onChange = (userId: number) => {
        filterByUserId(userId);
    };

    const onSearch = (value: string) => {
        console.log('search:', value);
    };

    return (
        <div>
            <Divider titlePlacement="start" style={{ borderColor: '#722ed188' }}>User</Divider>
            <Select
                style={{minWidth: "100%"}}
                showSearch={{ optionFilterProp: 'label', onSearch }}
                placeholder="Select a person"
                onChange={onChange}
                options={[{value: null, label: "All Users"}, ...users.map(u => ({value: u.id, label: u.name}))]}
                defaultValue={null}
                value={filters.userId}
            />
        </div>
        
    )
}