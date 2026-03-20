import { useSelector } from "react-redux";
import UserCardMain from "./UserCard/UserCardMain";
import ErrorAlert from "../../../shared/components/ErrorAlert";
import { selectUsersData } from "../../../store/users/usersSelectors";
import { Empty, Flex, Spin } from "antd";


export default function UsersList(){
    const { users, isLoading, error } = useSelector(selectUsersData);
    
    if(error) return <ErrorAlert description={error}/>

    return (
        <Spin spinning={isLoading} size="large">
            <Flex component="li" vertical gap="2.5rem" align="center" style={{padding: "1rem"}}>
                {!isLoading && (
                    users.length > 0 ? (
                        users.map(el => <UserCardMain key={el.id} user={el} />)
                    ) : (
                        <Empty description="No Users found" />
                    )
                )}
            </Flex>
        </Spin>
    )
}