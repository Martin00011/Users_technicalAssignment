import { Button, Form } from 'antd';
import type { EditPostsFormFieldsT, PostT } from '../types';
import TextArea from 'antd/es/input/TextArea';




type EditFormPropsT = {
    postData: PostT,
    onSubmit: (data: EditPostsFormFieldsT)=>void
}
//TODO: Add other fields




export default function EditPostsForm({postData, onSubmit}: EditFormPropsT){
    const [form] = Form.useForm();

    form.setFieldsValue({
        title: postData.title, 
        body: postData.body, 
    });

    return (
        <Form
            name="basic"
            form={form}
            initialValues={{ remember: true }}
            onFinish={onSubmit}
            autoComplete="off"
            layout="vertical"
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
                <Button type="primary" color='purple' htmlType="submit">
                    Submit
                </Button>
            </Form.Item>
        </Form>
    )
}

