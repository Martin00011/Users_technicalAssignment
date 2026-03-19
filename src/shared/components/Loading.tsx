import { Flex, Spin } from "antd";

export default function Loading(){
    return (
         <Flex style={{margin: "1rem"}} align="center" gap="medium" justify="center">
            <Spin size="large"/>
        </Flex>
    )
}