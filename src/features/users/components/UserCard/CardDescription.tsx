import { Divider, Flex } from "antd";
import type { UserT } from "../../types";

type UserDescPropsT = {
    user: UserT;
}

const descriptionStyle: React.CSSProperties = {
};

const smallTextS: React.CSSProperties = {
    fontSize: "0.6rem",
    color: "#722ed1ac"
};


export default function CardDescription({user}: UserDescPropsT){
    return (
        <Flex justify="space-between" style={descriptionStyle} orientation="horizontal">
            <Flex orientation="vertical" gap="small" >
                <p style={{color:"#333"}}><span style={smallTextS}>Email:</span> {user.email}</p>
                <p style={{color:"#333"}}><span style={smallTextS}>City:</span> {user.address.city}</p>
                <p style={{color:"#333"}}><span style={smallTextS}>Street:</span> {user.address.street}</p>
                <p style={{color:"#333"}}><span style={smallTextS}>Suite:</span> {user.address.suite}</p>
            </Flex>
            <Divider orientation="vertical" size="large" style={{height: "4rem"}}/>
            <Flex orientation="vertical">
                <p style={{color:"#333"}}><span style={smallTextS}>Phone:</span> {user.phone}</p>
                <p style={{color:"#333"}}><span style={smallTextS}>Website:</span> {user.website}</p>
                <p style={{color:"#333"}}><span style={smallTextS}>Company:</span> {user.company.name}</p>
            </Flex>
        </Flex>
    )
}


