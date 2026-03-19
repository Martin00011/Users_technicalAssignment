import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../../store/store";
import { fetchUsers } from "../../../store/users/usersThunks";
import { usersSelectors } from "../../../store/users/usersSlice";


export const useLoadUsers = () => {
    const users = useSelector(usersSelectors.selectAll)
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        if(users.length > 0) return;
        dispatch(fetchUsers());
    }, [users, dispatch]);
};