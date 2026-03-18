import { Outlet } from "react-router";
import MainNav from "./Navigation";
import { useLoadUsers } from "../features/users/hooks/useLoadUsers";
import { ConfigProvider, Grid, type ThemeConfig } from "antd";


const { useBreakpoint } = Grid;


export default function RootDashboard(){
    useLoadUsers();
    const screens = useBreakpoint(); 


    return (
        <ConfigProvider
            componentSize={screens.xs ? "small" : "middle"}
            theme={themeStyles}
        >
            <MainNav/>
            <Outlet/>
        </ConfigProvider>
    )
}

//Styles
const themeStyles: ThemeConfig = {
        token: {
            colorPrimary: '#722ed1',      
            borderRadius: 8,               
            colorText: '#333',             
            controlHeight: 40,             
        },
        components: {
            Button: {
                colorPrimaryHover: '#722ed1da', 
                borderRadius: 10,             
            },
        },
    }
