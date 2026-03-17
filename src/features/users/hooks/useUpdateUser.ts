import { useState } from "react";
import { useDispatch } from "react-redux";
import { editUser } from "../../../store/users/usersSlice";
import type { FormFieldsT, UserT } from "../types";

export default function useUpdateUser(user: UserT, setIsOpen: (value: boolean) => void){
    const [isUserUpdated, setIsUserUpdated] = useState<boolean>(false);
    const [currentUser, setCurrentUser] = useState<UserT>(user);
    const dispatch = useDispatch();

    const handleUpdate = (data: FormFieldsT)=>{
        setCurrentUser(prev=>{
            return {
                ...prev,
                name: data.name,
                username: data.username,
                email: data.email,
                address: {...prev.address, street: data.street, suite: data.suite, city: data.city},
                phone: data.phone,
                website: data.website,
                company: {...prev.company, name: data.companyName}
            }
        })
        setIsUserUpdated(true);
        setIsOpen(false);
    }

    const handleUndo = ()=>{
        setCurrentUser(user);
        setIsUserUpdated(false);
    }

    const handleSubmit = ()=>{
        dispatch(editUser(currentUser));
        setIsUserUpdated(false);
    }


    return {currentUser, isUserUpdated, handleSubmit, handleUndo, handleUpdate};
}