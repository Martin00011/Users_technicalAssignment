import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TodosFiltersT, TodoT } from "../../features/todos/types";
import { fetchTodos } from "./todosThunks";


type TodosState = {
    todos: TodoT[];
    isLoading: boolean;
    error: string | null;
    currentPage: number;
    pageSize: number;
    filters: TodosFiltersT
};

const initialState: TodosState = {
    todos: [],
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
};



const todosSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        setTodos(state, action: PayloadAction<TodoT[]>) {
            state.todos = action.payload;
            state.isLoading = false;
            state.error = null;
        },
        updateStatus(state, action: PayloadAction<number>){
           const todo = state.todos.find(t => t.id === action.payload)
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
        setTodoAsCompleted(state, action: PayloadAction<number>){
           const todo = state.todos.find(t => t.id === action.payload)
            if (todo) {
                todo.completed = true
            }
        },
        setTodoAsPending(state, action: PayloadAction<number>){
           const todo = state.todos.find(t => t.id === action.payload)
            if(todo) {
                todo.completed = false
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
            state.todos = action.payload;
        })
        .addCase(fetchTodos.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        })
    },
});



export const { 
    setTodos, 
    setTodoAsCompleted, 
    setTodoAsPending, 
    setTodosIsLoading, 
    setTodosError, 
    setPage, 
    setFilters, 
    resetFilters, 
    updateStatus 
} = todosSlice.actions;


export default todosSlice.reducer;