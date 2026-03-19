import { useParams } from "react-router";
import { useLoadPosts } from "./hooks/useLoadPosts";
import { PostsContext } from "./postContext";
import Loading from "../../shared/components/Loading";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import type { PostsActionT, PostT } from "./types";
import { useReducer } from "react";
import PostsList from "./components/PostList";
import UserDetails from "../users/components/UserDetails/UserDetails";
import ErrorAlert from "../../shared/components/ErrorAlert";
import { usersSelectors } from "../../store/users/usersSlice";
import { Spin } from "antd";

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
      usersSelectors.selectById(state, parseInt(userId!))
  );


  if(user === undefined || isUserLoading) return <Loading/>;
  if(user === null) return <ErrorAlert title="User 404" description="User not exist!"/>;

  return (
    <PostsContext.Provider value={{ posts, user, dispatch }}>
        <UserDetails />
        {error ? <ErrorAlert description={error}/> : <Spin spinning={isPostsLoading} size="large">{<PostsList/>}</Spin>}
    </PostsContext.Provider>
  )
}