import { useContext, useCallback } from "react";
import { PostContext } from "../postcontext/postcontext";
import { createpost, getfeed,likepost,unlike } from "../../../services/postapi";
import { useEffect } from "react";

export const usePost = () => {
    const context = useContext(PostContext);
    
    if (!context) {
        throw new Error("usePost must be used within a PostContextProvider");
    }

    const { loading, setLoading, post, setPost, feed, setFeed } = context;

    const handlegetfeed = useCallback(async () => {
        setLoading(true);
        try {
            const data = await getfeed();
            setFeed(data.posts || []);
        } catch (error) {
            console.error("Error fetching feed:", error);
        } finally {
            setLoading(false);
        }
    }, [setLoading, setFeed]);


    const handlelike = async(post)=>{

        const data = await  likepost(post)
        await handlegetfeed()
    }
    const handleunlike = async(post)=>{
        const data = await unlike(post)
        await handlegetfeed()
    }

   const handlecreatepost = async(imagefile,caption)=>{
    setLoading(true)
    const data = await createpost(imagefile,caption)
    setFeed([data.post, ...feed])
    setLoading(false)

   }
   useEffect(()=>{
    handlegetfeed
   },[])


    return {
        loading,
        setLoading,
        post,
        setPost,
        feed,
        setFeed,
        handlegetfeed,
        handlecreatepost,
        handlelike,
        handleunlike
    };
};
