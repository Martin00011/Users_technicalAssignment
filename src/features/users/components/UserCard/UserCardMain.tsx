import { Avatar, Button, Card, Popconfirm, type CardMetaProps, type CardProps } from "antd";
import type {  UserT } from "../../types";
import { CaretDownOutlined,  CaretUpOutlined,  EditOutlined, EyeOutlined, RollbackOutlined, SaveOutlined } from "@ant-design/icons";
import { useState } from "react";
import MainModal from "../../../../shared/components/MainModal";
import EditForm from "../EditForm";
import CardDescription from "./CardDescription";
import { Link } from "react-router";
import useUpdateUser from "../../hooks/useUpdateUser";

type UserCardPropsT = {
    user: UserT;
}


const { Meta } = Card;

//TODO Improve this Component
export default function UserCardMain({ user } : UserCardPropsT){
    const [expanded, setExpanded] = useState(false);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const {currentUser, isUserUpdated, handleSubmit, handleUndo, handleUpdate} = useUpdateUser(user, setIsOpen);

    const actions = expanded
    ? [ 
        <Link to={`/posts/${user.id}`}><Button onClick={()=>setExpanded(prev=> !prev)} icon={<EyeOutlined />} variant="link" color="purple">Posts</Button></Link>,
        <Button onClick={()=>setIsOpen(true)} icon={<EditOutlined />} variant="link" color="purple">Edit</Button>,
        <Button disabled={isUserUpdated === false} onClick={handleSubmit} icon={<SaveOutlined />} variant="link" color="green">Save</Button>,
        <Popconfirm
            title="Undo Changes"
            description="Are you sure to undo changes?"
            onConfirm={handleUndo}
            okText="Yes"
            cancelText="No"
        >
            <Button disabled={isUserUpdated === false} icon={<RollbackOutlined />} variant="link" color="danger">Undo</Button>
        </Popconfirm>
    ]
        : 
    [];

    
    const sharedCardMetaProps: CardMetaProps = {
        avatar: <Avatar src="https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/man-user-circle-icon.png" />,
        description: <CardDescription user={currentUser}/>,
    };

    return (
        <>
            <Card
                actions={actions}
                title={currentUser.username}
                styles={stylesCardFn}
                extra={<Button onClick={()=>setExpanded(prev=> !prev)} icon={expanded ? <CaretUpOutlined /> : <CaretDownOutlined />} variant="link" color="purple">Options</Button>}
            >
                <Meta {...sharedCardMetaProps} title={currentUser.name} />
            </Card>
            <MainModal isModalOpen={isOpen} handleCancel={()=>setIsOpen(false)} footer={false} title="Edit User">
                <EditForm userData={currentUser} onSubmit={handleUpdate}/>
            </MainModal>
        </>
    );
}



//Styles
const stylesCardFn: CardProps['styles'] = {
    root: {
        // borderColor: '#696FC7',
        borderRadius: 8,
        maxWidth: "32rem",
        minWidth: "22rem",
        width: "100%",
        boxShadow: "0 0 12px 0px #696FC7",
    },
    extra: {
        color: '#696FC7',
    },
    title: {
        fontSize: 16,
        fontWeight: 500,
        color: '#722ed1',
    },
    
};