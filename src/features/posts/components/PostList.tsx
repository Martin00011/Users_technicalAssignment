import { usePostsContext } from "../hooks/usePostsContext";
import { Flex } from "antd";
import PostCard from "./PostCard";


export default function PostsList(){
    const { posts } = usePostsContext();

    return (
        <Flex gap="2rem" wrap={true} align="center" justify="center" style={{padding: "2rem"}}>  
            {
                posts.length > 0 ? posts.map(p=><PostCard post={p}/>) : <p>No posts yet...</p>
            }
        </Flex>
    )
}