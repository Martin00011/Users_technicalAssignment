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
    setUsers: usersAdapter.setAll,
    addUser: usersAdapter.addOne,
    removeUser: usersAdapter.removeOne,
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
