import { UserOutlined } from "@ant-design/icons";
import {  Avatar, Flex } from "antd";


type TableHeaderPropsT = {
    userName: string,
    todosCount: number
}

export default function TableHeader({userName, todosCount}: TableHeaderPropsT){
    
    return (
        <Flex align="center" gap="small" justify="space-between">
            <h3><UserOutlined /> {userName}</h3>
            <Avatar size="large">{todosCount}</Avatar>
        </Flex>
    )
}