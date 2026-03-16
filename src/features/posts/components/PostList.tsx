import useUpdatePost from "../hooks/useUpdatePost";
import Loading from "../../../shared/Loading";
import { usePostsContext } from "../hooks/usePostsContext";
import useDeletePost from "../hooks/useDeletePost";


export default function PostsList(){
    const { dispatch } = usePostsContext();
    const { mutatePost, isLoading: isUpdateLoading, error: updateError } = useUpdatePost(dispatch);
    const {deletePost, isLoading: isDeleteLoading, error: deleteError} = useDeletePost(dispatch);

    const handleUpdate = ()=>{
        mutatePost({title: 'ASD', body: "Test", userId: 1, id: "1"});
    }

    const handleDelete = ()=>{
        deletePost("1");
    }

    if(updateError) return <h1>{updateError}</h1>;
    if(deleteError) return <h1>{deleteError}</h1>;

    return (
        <>  
            {isUpdateLoading || isDeleteLoading && <Loading/>}
            <button onClick={handleUpdate}>Update</button>
            <button onClick={handleDelete}>Delete</button>
        </>
    )
}