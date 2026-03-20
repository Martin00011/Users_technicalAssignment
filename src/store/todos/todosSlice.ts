import { createEntityAdapter, createSlice, type EntityState, type PayloadAction } from "@reduxjs/toolkit";
import type { TodosFiltersT, TodoT } from "../../features/todos/types";
import { fetchTodos } from "./todosThunks";
import type { RootState } from "../store";


type TodosState = EntityState<TodoT, number> & {
    isLoading: boolean;
    error: string | null;
    currentPage: number;
    pageSize: number;
    filters: TodosFiltersT
};



// 1. Create adapter
const todosAdapter = createEntityAdapter<TodoT>();

// 2. Extend state
const initialState: TodosState = todosAdapter.getInitialState({
    isLoading: false,
    error: null,
    currentPage: 1,
    pageSize: 10,
    filters: {
        status: "all",
        title: "",
        userId: null,
        userName: "All Users",
    }
});



const todosSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        setTodos: todosAdapter.setAll,
        addTodos: todosAdapter.addOne,
        removeTodos: todosAdapter.removeOne,
        editTodos: todosAdapter.upsertOne,
        updateStatus(state, action: PayloadAction<number>) {
            const id = action.payload;
            const todo = state.entities[id];
            if (todo) {
                todosAdapter.updateOne(state, {
                    id,
                    changes: {
                        completed: !todo.completed,
                    },
                });
            }
        },
        setTodosIsLoading(state, action: PayloadAction<boolean>){
            state.isLoading = action.payload;
        },
        setTodosError(state, action: PayloadAction<string | null>){
            state.error = action.payload;
        },
        setPage(state, action: PayloadAction<number>){
            state.currentPage = action.payload <= 0 ? 1 : action.payload;
        },
        setFilters(state, action: PayloadAction<TodosFiltersT>){
            state.filters = action.payload;
        },
        resetFilters(state){
            state.filters = initialState.filters;
        }
        
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchTodos.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
        .addCase(fetchTodos.fulfilled, (state, action: PayloadAction<TodoT[]>) => {
            state.isLoading = false;
            todosAdapter.setAll(state, action.payload);
        })
        .addCase(fetchTodos.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        })
    },
});



export const { 
    setTodos, 
    setTodosIsLoading, 
    setTodosError, 
    setPage, 
    setFilters, 
    resetFilters, 
    updateStatus,
} = todosSlice.actions;


export default todosSlice.reducer;

export const todosSelectors = todosAdapter.getSelectors(
  (state: RootState) => state.todos
);