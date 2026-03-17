import { EditFilled, RollbackOutlined, SaveOutlined } from "@ant-design/icons";
import { Button, Flex, Popconfirm } from "antd";

type UserDetailsPorpsT = {
    onEdit: ()=>void
    onSave: ()=>void
    onUndo: ()=>void
    isDisabled: boolean
}

export default function UserDetailsActions({onEdit, onSave, onUndo, isDisabled}: UserDetailsPorpsT){
    return (
        <Flex gap="0.6rem">
            <Button onClick={onEdit} color="purple" icon={<EditFilled/>} variant="solid">Edit</Button> 
            <Button onClick={onSave} disabled={isDisabled} color="green" icon={<SaveOutlined/>} variant="solid">Save</Button>
            <Popconfirm
                        title="Undo Changes"
                        description="Are you sure to undo changes?"
                        onConfirm={onUndo}
                        okText="Yes"
                        cancelText="No"
                    >
                <Button disabled={isDisabled} color="danger" icon={<RollbackOutlined/>} variant="solid">Undo</Button>
            </Popconfirm>
        </Flex>
    )
}