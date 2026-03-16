import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const USER_EP = '/users';
export const USER_POSTS_EP = '/posts';
export const TODOS_EP = '/todos';
