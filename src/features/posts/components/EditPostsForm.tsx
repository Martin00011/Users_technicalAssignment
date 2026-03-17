import { Button, Flex, Form, Popconfirm } from 'antd';
import type { EditPostsFormFieldsT, PostT } from '../types';
import TextArea from 'antd/es/input/TextArea';
import { useState } from 'react';




type EditFormPropsT = {
    postData: PostT,
    onSubmit: (data: EditPostsFormFieldsT)=>void
}
//TODO: Add other fields




export default function EditPostsForm({postData, onSubmit}: EditFormPropsT){
    const [form] = Form.useForm();
    const [isUpdated, setIsUpdated] = useState<boolean>(false)


    const autoPopulateForm = (data: PostT)=>{
        form.setFieldsValue({
            title: data.title, 
            body: data.body, 
        });
        
    }

    const handleUndo = (data: PostT)=>{
        autoPopulateForm(data);
        setIsUpdated(false);
    }

    autoPopulateForm(postData);
    

    return (
        <Form
            name="basic"
            form={form}
            initialValues={{ remember: true }}
            onFinish={onSubmit}
            autoComplete="off"
            layout="vertical"
            onChange={()=>setIsUpdated(true)}
        >
            
            <Form.Item<EditPostsFormFieldsT>
                label="Title"
                name="title"
                rules={[{ required: true, message: 'Title is required!'}]}
            >
                <TextArea rows={2} />

            </Form.Item>
            <Form.Item<EditPostsFormFieldsT>
                label="Body"
                name="body"
                rules={[{ required: true, message: 'Body is required!'}]}
                
            >
                <TextArea rows={4} />
            </Form.Item>

            <Form.Item label={null}>
                <Flex gap="1rem">
                    <Button  variant="solid" color='purple' htmlType="submit">
                        Submit
                    </Button>
                    <Popconfirm
                        title="Delete the Post"
                        description="Please confirm Discar all changes!"
                        onConfirm={()=>handleUndo(postData)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button disabled={!isUpdated}  variant="solid" color='danger'>Undo</Button>
                    </Popconfirm>
                </Flex>
            </Form.Item>
        </Form>
    )
}

