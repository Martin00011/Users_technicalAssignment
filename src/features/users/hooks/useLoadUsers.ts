import { useEffect } from "react";
import axios from "axios";
import { apiClient, USER_EP } from "../../../api/client";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import { setError, setLoading, setUsers } from "../../../store/users/usersSlice";
import type { UserT } from "../types";


export const useLoadUsers = () => {
    const currentUsers = useSelector((state:RootState)=>state.users.users)
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        if(currentUsers.length > 0) return;

        const controller = new AbortController();

        const fetchUsers = async () => {
            dispatch(setLoading(true));

            try {
                const res: {data: UserT[]} = await apiClient.get(USER_EP, {
                    signal: controller.signal,
                });

                dispatch(setUsers(res.data));
            } catch (error) {
                if (!axios.isCancel(error)) {
                    dispatch(setError("Failed to fetch users!"));
                }
            }finally{
                dispatch(setLoading(false));
            }
        };

        fetchUsers();

        return () => {
            controller.abort();
        };
    
    }, [currentUsers.length, dispatch]);
};