import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import { fetchUsers } from "../../../store/users/usersThunks";


export const useLoadUsers = () => {
    const users = useSelector((state:RootState)=>state.users.users)
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        if(users.length > 0) return;
        dispatch(fetchUsers());
    }, [users.length, dispatch]);
};