import { createEntityAdapter, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserT } from "../../features/users/types";
import { fetchUsers } from "./usersThunks";
import type { RootState } from "../store";



// 1. Create adapter
const usersAdapter = createEntityAdapter<UserT>();

// 2. Extend state
const initialState = usersAdapter.getInitialState({
  isLoading: true,
  error: null as string | null
});


const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    // replaces setUsers
    setUsers: usersAdapter.setAll,

    // replaces addUser
    addUser: usersAdapter.addOne,

    // replaces removeUser
    removeUser: usersAdapter.removeOne,

    // replaces editUser
    editUser: usersAdapter.upsertOne,

    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
      state.error = null;
    },
    setError(state, action: PayloadAction<string | null>) {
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

        usersAdapter.setAll(state, action.payload);
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  }
});

export const {
  setUsers,
  addUser,
  editUser,
  removeUser,
  setError,
  setLoading
} = usersSlice.actions;

export default usersSlice.reducer;

export const usersSelectors = usersAdapter.getSelectors(
  (state: RootState) => state.users
);


// interface UsersState {
//     users: UserT[];
//     isLoading: boolean;
//     error: string | null;
// }

// const initialState: UsersState = {
//     users: [],
//     isLoading: true,
//     error: null
// };

// const usersSlice = createSlice({
//     name: "users",
//     initialState,
//     reducers: {
//         setUsers(state, action: PayloadAction<UserT[]>) {
//             state.users = action.payload;
//             state.isLoading = false;
//             state.error = null;
//         },
//         addUser(state, action: PayloadAction<UserT>) {
//             state.users.push(action.payload);
//         },
//         removeUser(state, action: PayloadAction<string>) {
//             state.users = state.users.filter(user => user.id !== action.payload);
//         },
//         editUser(state, action: PayloadAction<UserT>){
//             state.users = state.users.map(user => {
//                 if(user.id === action.payload.id){
//                     return action.payload;
//                 }
//                 return user;
//             })
//         },
//         setLoading(state, action: PayloadAction<boolean>) {
//             state.isLoading = action.payload;
//             state.error = null;
//         },
//         setError(state, action: PayloadAction<string | null>){
//             state.error = action.payload;
//             state.isLoading = false;
//         }
//     },
//     extraReducers: (builder) => {
//         builder
//         .addCase(fetchUsers.pending, (state) => {
//             state.isLoading = true;
//             state.error = null;
//         })
//         .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<UserT[]>) => {
//             state.isLoading = false;
//             state.users = action.payload;
//         })
//         .addCase(fetchUsers.rejected, (state, action) => {
//             state.isLoading = false;
//             state.error = action.payload as string;
//         });
//     }
// });

// export const { setUsers, addUser, editUser, removeUser, setError, setLoading } = usersSlice.actions;
// export default usersSlice.reducer;