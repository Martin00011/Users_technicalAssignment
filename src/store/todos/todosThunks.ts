import { createAsyncThunk } from "@reduxjs/toolkit";
import { apiClient, TODOS_EP } from "../../api/client";
import type { TodoT } from "../../features/todos/types";
import type { AxiosError } from "axios";

export const fetchTodos = createAsyncThunk<TodoT[], void>(
  "todos/fetchTodos",
  async (_, { rejectWithValue, signal }) => {
    try {
      const res = await apiClient.get<TodoT[]>(TODOS_EP, { signal });
      return res.data;
    } catch (err) {
      const error = err as AxiosError;

      if (error.name === "CanceledError") {
        return rejectWithValue("Request cancelled");
      }

      return rejectWithValue("Failed to fetch Todos!");
    }
  }
);