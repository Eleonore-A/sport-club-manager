
export interface Post {
    id: number;
    title: string;
    body: string;
    images: string[];
    category: {id: number, name: string, banner: string};
    userId: number;
    likesCount: number;
    commentsCount: number;
    postedAt: string;
}

