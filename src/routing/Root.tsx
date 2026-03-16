import { Outlet } from "react-router";
import MainNav from "./Navigation";
import { useLoadUsers } from "../features/users/hooks/useLoadUsers";




export default function RootDashboard(){
    useLoadUsers();

    return (
        <div>
            <MainNav/>
            <Outlet/>
        </div>
    )
}