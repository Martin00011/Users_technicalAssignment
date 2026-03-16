import { Avatar, Button, Card, type CardMetaProps, type CardProps } from "antd";
import type { FormFieldsT, UserT } from "../../types";
import { CaretDownOutlined,  CaretUpOutlined,  EditOutlined, EyeOutlined, RollbackOutlined, SaveOutlined } from "@ant-design/icons";
import { useState } from "react";
import MainModal from "../../../../shared/MainModal";
import EditForm from "./EditForm";
import { useDispatch } from "react-redux";
import { editUser } from "../../../../store/users/usersSlice";
import CardDescription from "./CardDescription";
import { Link } from "react-router";

type UserCardPropsT = {
    user: UserT;
}


const { Meta } = Card;

//TODO Improve this Component
export default function UserCardMain({ user } : UserCardPropsT){
    const [expanded, setExpanded] = useState(false);
    const [isUserUpdated, setIsUserUpdated] = useState<boolean>(false);
    const [currentUser, setCurrentUser] = useState<UserT>(user);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const dispatch = useDispatch();

    const handleOpen = ()=>{
        setIsOpen(true);
    }

    const handleClose = ()=>{
        setIsOpen(false);
    }

    const toggleActions = ()=>{
        setExpanded(prev=> !prev);
    }

    const handleUpdate = (data: FormFieldsT)=>{
        setCurrentUser(prev=>{
            return {
                ...prev,
                name: data.name,
                username: data.username,
                email: data.email,
                address: {...prev.address, street: data.street, suite: data.suite, city: data.city},
                phone: data.phone,
                website: data.website,
                company: {...prev.company, name: data.companyName}
            }
        })
        setIsUserUpdated(true);
        handleClose();
    }

    const handleUndo = ()=>{
        if(confirm("Are you sure you want to undo your changes?")){
            setCurrentUser(user);
            setIsUserUpdated(false);
        }
    }

    const handleSubmit = ()=>{
        dispatch(editUser(currentUser));
        setIsUserUpdated(false);
    }



    const actions = expanded
    ? [ 
        <Link to={`/posts/${user.id}`}><Button onClick={toggleActions} icon={<EyeOutlined />} type="link">See Posts</Button></Link>,
        <Button onClick={handleOpen} icon={<EditOutlined />} type="link" >Edit User</Button>,
        <Button disabled={isUserUpdated === false} onClick={handleSubmit} icon={<SaveOutlined />} type="link" >Submit</Button>,
        <Button disabled={isUserUpdated === false} onClick={handleUndo} icon={<RollbackOutlined />} type="link" >Undo</Button>,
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
                extra={<Button onClick={toggleActions} icon={expanded ? <CaretUpOutlined /> : <CaretDownOutlined />} type="link" >Options</Button>}
            >
                <Meta {...sharedCardMetaProps} title={currentUser.name} />
            </Card>
            <MainModal isModalOpen={isOpen} handleCancel={handleClose} footer={false} title="Edit User">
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
        color: '#A7AAE1',
    },
    
};