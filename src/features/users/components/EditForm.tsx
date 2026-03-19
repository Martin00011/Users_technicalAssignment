import { Button, Divider, Flex, Form, Input, Popconfirm } from 'antd';
import type { FormFieldsT, UserT } from '../types';
import { useEffect, useState } from 'react';
import { buildRules } from '../../../shared/utils/validationRules';


type EditFormPropsT = {
    userData: UserT,
    onSubmit: (data: FormFieldsT)=>void
}


export default function EditForm({userData, onSubmit}: EditFormPropsT){
    const [form] = Form.useForm();
    const [isUpdated, setIsUpdated] = useState<boolean>(false)

    const autoPopulateForm = (data: UserT)=>{
        form.setFieldsValue({
            name: data.name, 
            username: data.username,
            email: data.email,
            street: data.address.street,
            suite: data.address.suite,
            city: data.address.city,
            phone: data.phone,
            website: data.website,
            companyName: data.company.name,
        });
    }

    const handleUndo = (data: UserT)=>{
        autoPopulateForm(data);
        setIsUpdated(false);
    }


    useEffect(()=>{
        autoPopulateForm(userData);
    }, [userData])
    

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
            <Divider titlePlacement="start" style={{ borderColor: '#722ed1' }}>Personal</Divider>
            <Form.Item<FormFieldsT>
                label="Name"
                name="name"
                rules={buildRules({field: "Name", min: 3})}
            >
                <Input style={{margin:"0 auto"}} />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Username"
                name="username"
                rules={buildRules({field: "Username", min: 3})}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Email"
                name="email"
                rules={buildRules({ field: "Email", type: "email" })}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Phone"
                name="phone"
                rules={buildRules({field: "Phone", min: 9})}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Website"
                name="website"
                rules={buildRules({ field: "Website", min: 6})}
            >
                <Input />
            </Form.Item>
            
            <Divider titlePlacement="start" style={{ borderColor: '#722ed1' }}>Address</Divider>
            <Form.Item<FormFieldsT>
                label="Street"
                name="street"
                rules={buildRules({field: "Street", min: 3})}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="Suite"
                name="suite"
                rules={buildRules({field: "Suite", min: 3})}
            >
                <Input />
            </Form.Item>

            <Form.Item<FormFieldsT>
                label="City"
                name="city"
                rules={buildRules({field: "City", min: 3})}
            >
                <Input />
            </Form.Item>
            <Divider titlePlacement="start" style={{ borderColor: '#722ed1' }}>Company</Divider>
            <Form.Item<FormFieldsT>
                label="Company Name"
                name="companyName"
                rules={buildRules({field: "Company Name", min: 3})}
            >
                <Input />
            </Form.Item>

            <Form.Item label={null}>
                <Flex gap="1rem">
                    <Button disabled={!isUpdated} variant="solid" color='purple' htmlType="submit">
                        Submit
                    </Button>
                    <Popconfirm
                        title="Delete the Post"
                        description="Please confirm Discar all changes!"
                        onConfirm={()=>handleUndo(userData)}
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

