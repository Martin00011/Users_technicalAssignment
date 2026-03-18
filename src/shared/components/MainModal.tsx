import { Modal } from "antd";
import type { ReactNode } from "react";


type ModalPropsT = {
    children: ReactNode,
    isModalOpen: boolean,
    handleOk?: ()=>void,
    handleCancel: ()=>void,
    title: string,
    footer?: boolean
}
export default function MainModal({children, isModalOpen, handleOk, handleCancel, title="", footer=true}: ModalPropsT){
    return (
        <Modal
            title={title}
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isModalOpen}
            onOk={handleOk != undefined ? handleOk : ()=>{}}
            onCancel={handleCancel}
            footer={footer}
            style={{paddingBottom: "1rem"}}
            destroyOnHidden={true}
        >
            {children}
        </Modal>
    )
}