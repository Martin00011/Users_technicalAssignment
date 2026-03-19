import { usePostsContext } from "../hooks/usePostsContext";
import { Empty, Flex } from "antd";
import PostCard from "./PostCard";


export default function PostsList(){
    const { posts } = usePostsContext();

    return (
        <Flex component={"li"} gap="2rem" wrap={true} align="center" justify="center" style={{padding: "2rem"}}>  
            {
                posts.length > 0 ? posts.map(p=><PostCard key={p.id} post={p}/>) : <Empty description="No Posts for this User..."/>
            }
        </Flex>
    )
}