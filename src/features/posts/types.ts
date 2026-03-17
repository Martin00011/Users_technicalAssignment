import type { ActionDispatch } from "react";
import type { UserT } from "../users/types";


export type PostsActionT =
    {type: "SET_POSTS", payload: PostT[]}
    | { type: "UPDATE_POST"; payload: PostT }
    | { type: "DELETE_POST"; payload: string };

export type PostT = {
    userId: number;
    id: string;
    title: string;
    body: string;
}


export type PostsContextType = {
    posts: PostT[];
    user: UserT;
    dispatch: ActionDispatch<[action: PostsActionT]>;
}


export type PostsDispatchT = (action: PostsActionT) => void;

export type EditPostsFormFieldsT ={
    title: string;
    body: string;
}