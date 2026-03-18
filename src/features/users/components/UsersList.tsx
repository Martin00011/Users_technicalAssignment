import Loading from "../../../shared/components/Loading";
import type { RootState } from "../../../store/store";
import { useSelector } from "react-redux";
import UserCardMain from "./UserCard/UserCardMain";
import ErrorAlert from "../../../shared/components/ErrorAlert";



const usersListStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    padding: "2rem",
    alignItems: "center"
};


export default function UsersList(){
    const {users, isLoading, error} = useSelector((state: RootState)=> state.users);
    if(error) return <ErrorAlert description={error}/>

    return (
        <li style={usersListStyle}>
            {
                isLoading 
                ?
                    <Loading/>
                :
                (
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