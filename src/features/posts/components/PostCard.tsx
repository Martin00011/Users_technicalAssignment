import { Button, Card, Popconfirm, type CardProps } from "antd";
import type { EditPostsFormFieldsT, PostT } from "../types";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { useState } from "react";
import MainModal from "../../../shared/components/MainModal";
import useUpdatePost from "../hooks/useUpdatePost";
import { usePostsContext } from "../hooks/usePostsContext";
import EditPostsForm from "./EditPostsForm";
import useDeletePost from "../hooks/useDeletePost";
import useAppNotification from "../../../hooks/useNotification";


const { Meta } = Card;


export default function PostCard({ post }: {post: PostT}){
    const { dispatch } = usePostsContext();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const { mutatePost, isLoading: updateIsLoading, error: updateError, removeUpdateErr } = useUpdatePost(dispatch);
    const {deletePost, isLoading: deletingIsLoading, error: deleteError, removeDeleteErr} = useDeletePost(dispatch);
    const {contextHolder, openNotificationWithIcon} = useAppNotification();

    const submitHandler = (data: EditPostsFormFieldsT)=>{
        mutatePost({...post, ...data});
        setIsOpen(false);
    }

    if(updateError){
        openNotificationWithIcon("error", "Update Error", `${updateError}`);
        removeUpdateErr();
    };
    if(deleteError){
        openNotificationWithIcon("error", "Delete Error", `${deleteError}`);
        removeDeleteErr()
    };


    return (
         <>
            {contextHolder}
            <Card
                actions={[
                    <Button onClick={()=>setIsOpen(!isOpen)} icon={<EditOutlined />} variant="link" color="purple">Edit</Button>,
                    <Popconfirm
                        title="Delete the Post"
                        description="Are you sure to delete this Post?"
                        onConfirm={()=>deletePost(post.id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button  icon={<DeleteOutlined />} variant="link" color="danger">Delete</Button>
                    </Popconfirm>,
                ]}
                styles={stylesCardFn}
                loading={updateIsLoading || deletingIsLoading}
            >
                <Meta description={<p>{post.body}</p>} title={post.title} />
            </Card>
            {isOpen && <MainModal isModalOpen={isOpen} handleCancel={()=>setIsOpen(false)} footer={false} title="Edit User">
                <EditPostsForm postData={post} onSubmit={submitHandler}/>
            </MainModal>}
        </>
    )
}




//Styles

const stylesCardFn: CardProps['styles'] = {
    root: {
        // borderColor: '#696FC7',
        borderRadius: 8,
        maxWidth: "32rem",
        minWidth: "22rem",
        width: "100%",
        boxShadow: "0 0 12px 0px #33333381",

    },
    body: {
        height: "12rem"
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