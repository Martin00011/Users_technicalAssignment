import { Avatar, Descriptions, Divider, Skeleton, type DescriptionsProps } from "antd";
import { usePostsContext } from "../../../posts/hooks/usePostsContext";
import UserDetailsActions from "./UserDetailsActions";
import MainModal from "../../../../shared/components/MainModal";
import { useState } from "react";
import EditForm from "../EditForm";
import useUpdateUser from "../../hooks/useUpdateUser";
import initialsBuilder from "../../../../shared/utils/initialsBuilder";



const styles: DescriptionsProps['styles'] = {
  label: {
    color: '#722ed1',
  },
  root: {
    padding: "2rem"
  }
};


export default function UserDetails(){
    //TODO: Get user by ID from here to avoid unnecessary rerenders
    const { user } = usePostsContext();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const {currentUser, isUserUpdated, handleSave, handleUndo, handleUpdate} = useUpdateUser(user, setIsOpen);

    const items: DescriptionsProps['items'] = [
        {
            label: 'UserName',
            span: 'filled',
            children: currentUser.username,
        },
        {
            label: 'Email',
            span: 'filled',
            children: currentUser.email,
        },
        {
            label: 'City',
            children: currentUser.address.city,
        },
        {
            label: 'Street',
            span: 'filled',
            children: currentUser.address.street,
        },
        {
            label: 'Suite',
            children: currentUser.address.suite,
        },
        {
            label: 'Phone',
            span: 'filled',
            children: currentUser.phone,
        },
        {
            label: 'Website',
            children: currentUser.website,
        },
        {
            label: 'Company',
            children: currentUser.company.name,
        },
    ];

    if (!user || !currentUser) {
        // Skeleton placeholders
        return (
            <>
                <Skeleton
                    avatar={{ size: 64, shape: 'circle' }}
                    paragraph={{ rows: 8 }}
                    active
                    title={false}
                />
                <Divider style={{ paddingInline: '2rem', borderColor: "#33333357" }} />
            </>
        );
    }

    return (
        <>
            <Descriptions 
                styles={styles}  
                extra={
                    <UserDetailsActions 
                        onSave={handleSave} 
                        onUndo={handleUndo} 
                        onEdit={()=>setIsOpen(true)} 
                        isDisabled={!isUserUpdated}
                    />
                } 
                bordered 
                title={<p> <Avatar style={{ backgroundColor: '#722ed1' }}>{initialsBuilder(user.name)}</Avatar> {currentUser.name}</p>} 
                items={items} 
            />
            <MainModal  isModalOpen={isOpen} handleCancel={()=>setIsOpen(false)} footer={false} title="Edit User">
                <EditForm userData={currentUser} onSubmit={handleUpdate}/>
            </MainModal>
            <Divider style={{ paddingInline: '2rem', borderColor: "#33333357" }} titlePlacement="start">{user.name}'s Posts</Divider>
        </>
    )
}