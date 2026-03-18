import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiClient, USER_EP } from "../../api/client";
import type { AxiosError } from "axios";
import type { UserT } from "../../features/users/types";

export const fetchUsers = createAsyncThunk<UserT[], void>(
  "users/fetchUsers",
  async (_, { rejectWithValue, signal }) => {
    try {
      const res = await apiClient.get<UserT[]>(USER_EP, { signal });
      return res.data;
    } catch (err) {
      const error = err as AxiosError;

      if (error.name === "CanceledError") {
        return rejectWithValue("Request cancelled");
      }

      return rejectWithValue("Something went wrong with fetching the Users!");
    }
  }
);