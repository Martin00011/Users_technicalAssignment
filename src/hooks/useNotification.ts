import { notification } from "antd";

type NotificationType = 'success' | 'info' | 'warning' | 'error';

export default function useAppNotification(){
    const [api, contextHolder] = notification.useNotification();
    
    
    const openNotificationWithIcon = (type: NotificationType, title: string, description: string) => {
        api[type]({
            title,
            description,
        });
    };

    return {contextHolder, openNotificationWithIcon};
}