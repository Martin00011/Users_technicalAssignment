
import { Button, Flex } from "antd";
import SelectUser from "./SelectUser";
import TitleSearch from "./TitleSearch";
import SelectStatus from "./SelectStatus";
import useFilterTodos from "../../hooks/useFilterTodos";
import { FilterOutlined } from "@ant-design/icons";

export default function FilterTodos(){
    const { resetAllFilters } = useFilterTodos();
    return (
        <Flex component={"section"}  gap="1rem" vertical style={{padding: "2rem", maxWidth: "52rem", margin: "0 auto"}}>
            <Flex align="center" justify="space-between" gap="1rem">
                <h3><FilterOutlined /> Filters</h3>
                <Button color="primary" variant="solid" onClick={resetAllFilters} >Clear Filters</Button>
            </Flex>
            <Flex  vertical wrap={true} gap="1rem" style={{padding: "2rem", border: "1px solid #722ed188", borderRadius: "6px"}}>
                <SelectStatus />
                <SelectUser/>
                <TitleSearch/>
            </Flex>
        </Flex>
    )
}

//#722ed1