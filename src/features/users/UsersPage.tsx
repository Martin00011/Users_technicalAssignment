import { TeamOutlined } from "@ant-design/icons";
import UsersList from "./components/UsersList";
import { Divider, Flex } from "antd";

export default function UsersPage(){

    return (    
        <Flex align="center" vertical>
            <Divider style={{ borderColor: '#722ed188' }}>
                <h1 style={{color: "#722ed1", margin: "1rem"}}>All Users <TeamOutlined /></h1>
            </Divider>
            <UsersList/>
        </Flex>
    )
}