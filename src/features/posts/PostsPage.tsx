import { useParams } from "react-router";
import { useLoadPosts } from "./hooks/useLoadPosts";
import { PostsContext } from "./postContext";
import Loading from "../../shared/components/Loading";
import { useSelector } from "react-redux";
import { selectUserById } from "../../store/users/usersSelectors";
import type { RootState } from "../../store/store";
import type { PostsActionT, PostT } from "./types";
import { useReducer } from "react";
import PostsList from "./components/PostList";
import UserDetails from "../users/components/UserDetails/UserDetails";
import { Divider } from "antd";

function postsReducer(state: PostT[], action: PostsActionT): PostT[] {
  switch (action.type) {
    case "SET_POSTS":
      return action.payload;
    case "UPDATE_POST":
      return state.map(post => {
        if(post.id == action.payload.id){
          return  action.payload;
        }
        return post
      });
    case "DELETE_POST":
      return state.filter(post => post.id !== action.payload);
    default:
      return state;
  }
}


export default function PostsPage(){
  const { userId } = useParams();

  const [ posts, dispatch ] = useReducer(postsReducer, []);
  const { isLoading: isPostsLoading, error } = useLoadPosts(userId!, dispatch);
  const isUserLoading = useSelector((state: RootState)=> state.users.isLoading);

  const user = useSelector((state: RootState) =>
      selectUserById(state, userId!)
  )

  if(error) return <h1>{error}</h1>;
  if(user == undefined || isUserLoading) return <Loading/>;
  if(user === null) return <h1>User not exist!</h1>;

  return (
    <PostsContext.Provider value={{ posts, user, dispatch }}>
        <UserDetails />
        <Divider style={{ paddingInline: '2rem', borderColor: "#33333357" }} titlePlacement="start">{user.name}'s Posts</Divider>
        {isPostsLoading ? <Loading/> : <PostsList/>}
    </PostsContext.Provider>
  )
}