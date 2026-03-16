import { useContext } from "react";
import { PostsContext } from "../postContext";

export function usePostsContext() {
  const context = useContext(PostsContext);

  if (!context) {
    throw new Error("usePostsContext must be used inside PostsProvider");
  }

  return context;
}