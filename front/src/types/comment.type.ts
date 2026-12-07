export interface Comment {
    id: number;
    username: string;
    body: string;
    // userId: number;
    postId: number;
}
// TODO : uncomment userid when switching to real api