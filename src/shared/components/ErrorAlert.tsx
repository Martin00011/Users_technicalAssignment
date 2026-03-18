import { Alert, Button, Flex } from "antd"

type ErrorAlertT = {
    title?: string,
    description: string,
    action?: {
        btnName: string,
        callback: ()=>void
    }
}   

export default function ErrorAlert({title="Error!", description, action}: ErrorAlertT){
    return (
        <Flex style={{padding: "1rem" }} justify="center">
                <Alert
                    title={title}
                    showIcon
                    description={description}
                    type="error"
                    styles={{root: {margin: "1rem", minWidth: "22rem"}}}
                    action={
                        action && <Button onClick={action.callback} size="small" danger>
                            {action.btnName}
                        </Button>
                    }
                />
        </Flex>
    )
}