import Loading from "../../../shared/components/Loading";
import { useSelector } from "react-redux";
import UserCardMain from "./UserCard/UserCardMain";
import ErrorAlert from "../../../shared/components/ErrorAlert";
import { selectUsersData } from "../../../store/users/usersSelectors";



const usersListStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    padding: "2rem",
    alignItems: "center"
};

//TODO: Check if loading state is possible to be hadled by Ant component
export default function UsersList(){
    const { users, isLoading, error } = useSelector(selectUsersData);
    
    if(error) return <ErrorAlert description={error}/>

    return (
        <li style={usersListStyle}>
            {
                isLoading 
                ? <Loading/> : (
                    users.length > 0 
                    ?
                        users.map(el=> <UserCardMain key={el.id} user={el}/>)
                    :
                        <p>There is no users to show...</p>
                )
            
            }
        </li>
    )
}