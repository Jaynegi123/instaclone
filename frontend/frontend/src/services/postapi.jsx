import axios from "axios";

const api = axios.create({
    baseURL:"http://localhost:3000",
    withCredentials:true
})
export async function getfeed() {
    const response = await api.get('/api/posts/feed')
    return response.data
} 


export async function createpost(imagefile,caption) {
    const formdata = new FormData;
    formdata.append("image",imagefile),
    formdata.append("caption", caption)
    const response = await api.post('/api/posts',formdata)
    return response.data
}
export async function likepost(postid) {
    const response = await api.post('/api/posts/like/'+postid)
    return response.data 
}
export async function unlike(postid) {
    const response = await api.post('/api/posts/unlike',+postid)
    return response.data
} 