import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../store';

const selectTodos = (state: RootState) => {
  return state.todos.todos
};

const selectFilters = (state: RootState) => state.todos.filters

export const selectFilteredTodos = createSelector(
  [selectTodos, selectFilters],
  (todos, filters) => {

    return todos.filter(todo => {

      if (filters.status === "completed" && !todo.completed) return false
      if (filters.status === "pending" && todo.completed) return false

      if (filters.title && !todo.title.includes(filters.title)) return false

      if (filters.userId !== null && todo.userId !== filters.userId) return false

      return true
    })
  }
)

export const selectCurrentPage = (state: RootState) => state.todos.currentPage
export const selectPageSize = (state: RootState) => state.todos.pageSize

export const selectPaginatedTodos = createSelector(
  [selectFilteredTodos, selectCurrentPage, selectPageSize],
  (todos, currentPage, pageSize) => {

    const start = (currentPage - 1) * pageSize

    return todos.slice(start, start + pageSize)
  }
)


export const selectTotalTodosPages = createSelector(
  [selectFilteredTodos, selectPageSize],
  (todos, pageSize) => Math.ceil(todos.length / pageSize)
)
