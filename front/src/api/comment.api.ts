import axios from "axios"
import type { Comment } from "../types/comment.type.ts"

const API_URL = "http://localhost:3001";

interface CommentDto {
    postId: number;
    id: number;
    username: string;
    body: string;

}

export async function getCommentsByPost(postId: string): Promise<Comment[]> {
    const { data } = await axios.get<CommentDto[]>(`${API_URL}/posts/${postId}/comments`);

    return data.map((dto) => ({
        postId: dto.postId,
        id: dto.id,
        username: dto.username,
        body: dto.body,

    }));
}