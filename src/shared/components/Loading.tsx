import { LoadingOutlined } from "@ant-design/icons";
import { Flex, Spin } from "antd";

export default function Loading(){
    return (
         <Flex style={{margin: "1rem"}} align="center" gap="medium" justify="center">
            <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
        </Flex>
    )
}