import { createContext } from "react";
import type { PostsContextType } from "./types";

export const PostsContext = createContext<PostsContextType | undefined>(
  undefined
);
