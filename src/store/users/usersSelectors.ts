import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { UserT } from '../../features/users/types';

const selectUsers = (state: RootState) => {
  return state.users.users
};
const selectUserId = (_: RootState, userId: string) => userId;

export const selectUserById = createSelector(
  [selectUsers, selectUserId],
  (users, userId): null | UserT => {
    return users.find((user) => user.id == userId) ?? null;
  }
);