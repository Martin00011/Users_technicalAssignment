import { Divider, Select } from "antd";
import useFilterTodos from "../../hooks/useFilterTodos";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../store/store";
import { selectUsersData } from "../../../../store/users/usersSelectors";

export default function SelectUser(){
    const { filterByUserId } = useFilterTodos();
    const { users } = useSelector(selectUsersData);
    const filters = useSelector((state: RootState)=>state.todos.filters);
    
    return (
        <div>
            <Divider titlePlacement="start" style={{ borderColor: '#722ed188' }}>User</Divider>
            <Select
                style={{minWidth: "100%"}}
                placeholder="Select a person"
                onChange={(value, option)=>{
                    if (!option || Array.isArray(option)) return;
                    filterByUserId(value, option.label);
                }}
                options={[{value: null, label: "All Users"}, ...users.map(u => ({value: u.id, label: u.name}))]}
                defaultValue={null}
                value={filters.userId}
            />
        </div>
    )
}