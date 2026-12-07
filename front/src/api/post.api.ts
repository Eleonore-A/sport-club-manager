
import axios from "axios"
import type { Post } from "../types/post.type.ts"


const API_URL = "http://localhost:3001";


export async function getPosts(): Promise<Post[]> {
    const { data } = await axios.get<Post[]>(`${API_URL}/posts`);

    return data;
}

export async function getPostById(postId: string): Promise<Post> {
    const { data } = await axios.get<Post>(`${API_URL}/posts/${postId}`);

    return data;
}