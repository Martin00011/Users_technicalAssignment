import Search, { type SearchProps } from "antd/es/input/Search";
import useFilterTodos from "../../hooks/useFilterTodos";
import { Divider } from "antd";


export default function TitleSearch(){
    const { filterByTitle } = useFilterTodos();
    const onSearch: SearchProps['onSearch'] = (value, _e, info) => {
        console.log(info?.source, value);
        filterByTitle(value);
    };

    return (
        <div>
            <Divider titlePlacement="start" style={{ borderColor: '#722ed188' }}>Search</Divider>
            <Search
                placeholder="Searched Title..."
                allowClear
                enterButton="Search"
                size="large"
                onSearch={onSearch}
            />
        </div>
    )
}
