import { Divider, Radio, type RadioChangeEvent } from "antd";
import type { TodosFiltersT } from "../../types";
import useFilterTodos from "../../hooks/useFilterTodos";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../store/store";

export default function SelectStatus(){
    const { filterByStatus } = useFilterTodos();
    const filters = useSelector((state: RootState)=> state.todos.filters);

    const onChange = (e: RadioChangeEvent) => {
        const value: TodosFiltersT["status"] = e.target.value;
        filterByStatus(value);
    };

    const optionsValues: TodosFiltersT["status"][] = ["all", "completed", "pending"];

    return (
        <div>
            <Divider titlePlacement="start" style={{ borderColor: '#722ed188' }}>Status</Divider>
            <Radio.Group
                block
                options={optionsValues.map(el=> ({value: el, label: el.charAt(0).toUpperCase() + el.slice(1)}))}
                defaultValue="all"
                optionType="button"
                buttonStyle="solid"
                value={filters.status}
                onChange={onChange}
                
            />
        </div>
    )
}