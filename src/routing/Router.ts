import { createBrowserRouter } from "react-router"
import RootDashboard from "./Root"
import UsersPage from "../features/users/UsersPage"
import TodosPage from "../features/todos/TodosPage"
import PostsPage from "../features/posts/PostsPage"

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootDashboard,
        children: [
            {
                index: true,
                Component: UsersPage,
            },
            {
                path: "todos",
                Component: TodosPage,
            },
            {
                path: "posts/:userId",
                Component: PostsPage,
            }
        ]
    }
]) 