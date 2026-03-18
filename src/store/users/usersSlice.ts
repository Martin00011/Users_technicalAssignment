import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserT } from "../../features/users/types";
import { fetchUsers } from "./usersThunks";


interface UsersState {
    users: UserT[];
    isLoading: boolean;
    error: string | null;
}

const initialState: UsersState = {
    users: [],
    isLoading: true,
    error: null
};

const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        setUsers(state, action: PayloadAction<UserT[]>) {
            state.users = action.payload;
            state.isLoading = false;
            state.error = null;
        },
        addUser(state, action: PayloadAction<UserT>) {
            state.users.push(action.payload);
        },
        removeUser(state, action: PayloadAction<string>) {
            state.users = state.users.filter(user => user.id !== action.payload);
        },
        editUser(state, action: PayloadAction<UserT>){
            state.users = state.users.map(user => {
                if(user.id === action.payload.id){
                    return action.payload;
                }
                return user;
            })
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.isLoading = action.payload;
            state.error = null;
        },
        setError(state, action: PayloadAction<string | null>){
            state.error = action.payload;
            state.isLoading = false;
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchUsers.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
        .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<UserT[]>) => {
            state.isLoading = false;
            state.users = action.payload;
        })
        .addCase(fetchUsers.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
    }
});

export const { setUsers, addUser, editUser, removeUser, setError, setLoading } = usersSlice.actions;
export default usersSlice.reducer;