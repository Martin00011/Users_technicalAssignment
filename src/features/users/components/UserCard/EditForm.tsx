import { Button, Divider, Form, Input } from 'antd';
import type { FormFieldsT, UserT } from '../../types';




type EditFormPropsT = {
    userData: UserT,
    onSubmit: (data: FormFieldsT)=>void
}
//TODO: Add other fields




export default function EditForm({userData, onSubmit}: EditFormPropsT){
    const [form] = Form.useForm();

    form.setFieldsValue({
        name: userData.name, 
        username: userData.username,
        email: userData.email,
        street: userData.address.street,
        suite: userData.address.suite,
        city: userData.address.city,
        phone: userData.phone,
        website: userData.website,
        companyName: userData.company.name,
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
            <Divider titlePlacement="start" style={{ borderColor: '#7cb305' }}>Personal</Divider>
            <Form.Item<FormFieldsT>
                label="Name"
                name="name"
                rules={[{ required: true, message: 'Name is required!' }]}
            >
                <Input style={{margin:"0 auto"}} />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Username"
                name="username"
                rules={[{ required: true, message: 'Please input your username!' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Email"
                name="email"
                rules={[{ required: true, message: 'Please input your email!', type: "email"}]}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Phone"
                name="phone"
                rules={[{ required: true, message: 'Phone must be at least 9 symbols!', min: 9}]}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Website"
                name="website"
                rules={[{ required: true, message: 'Please input your Website!' }]}
            >
                <Input />
            </Form.Item>
            
            <Divider titlePlacement="start" style={{ borderColor: '#7cb305' }}>Address</Divider>
            <Form.Item<FormFieldsT>
                label="Street"
                name="street"
                rules={[{ required: true, message: 'Please input your Street!' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Suite"
                name="suite"
                rules={[{ required: true, message: 'Please input your City!' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="City"
                name="city"
                rules={[{ required: true, message: 'Please input your City!' }]}
            >
                <Input />
            </Form.Item>
            <Divider titlePlacement="start" style={{ borderColor: '#7cb305' }}>Company</Divider>
            <Form.Item<FormFieldsT>
                label="Company Name"
                name="companyName"
                rules={[{ required: true, message: 'Please input your Company Name!' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item label={null}>
                <Button type="primary" htmlType="submit">
                    Submit
                </Button>
            </Form.Item>
        </Form>
    )
}

