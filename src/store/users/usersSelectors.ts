import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import { usersSelectors } from './usersSlice';



export const selectUsersData = createSelector(
  [
    usersSelectors.selectAll,
    (state: RootState) => state.users.isLoading,
    (state: RootState) => state.users.error
  ],
  (users, isLoading, error) => ({
    users: users,
    isLoading,
    error
  })
);