import Search, { type SearchProps } from "antd/es/input/Search";
import useFilterTodos from "../../hooks/useFilterTodos";
import { Divider } from "antd";


export default function TitleSearch(){
    const { filterByTitle } = useFilterTodos();

    const onSearch: SearchProps['onSearch'] = (value) => {
        filterByTitle(value.trim());
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.trim();
        filterByTitle(value);
    };

    return (
        <div>
            <Divider titlePlacement="start" style={{ borderColor: '#722ed188' }}>Search</Divider>
            <Search
                placeholder="Searched Title..."
                allowClear
                enterButton="Search"
                onSearch={onSearch}
                onChange={handleChange}
            />
        </div>
    )
}
