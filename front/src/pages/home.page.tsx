import { useQuery } from "@tanstack/react-query";
import type { Post } from "../types/post.type";
import { getPosts } from "../api/post.api";
import Card from "../ui/post.card";
import { Link } from "react-router";

export default function HomePage() {
    const {
        data: posts,
        isLoading,
        error,
    } = useQuery<Post[], Error>({
        queryKey: ["posts"],
        queryFn: getPosts,
    });

    if (isLoading) {
        return (
            <div className="flex justify-center my-20">
                <span
                    className="loading loading-spinner loading-lg text-[#5B8DB8]"
                    aria-label="Chargement"
                ></span>
            </div>
        );
    }
    if (error) {
        return <div>Erreur: {error.message}</div>;
    }

    if (!posts || posts.length === 0) {
        return (
            <div className="flex justify-center my-20">
                Pas encore de publications.
            </div>
        );
    }

    return (
        <>
            <div className="my-6">
                {posts && (
                    <div className="flex flex-wrap gap-6 justify-center  ">
                        {posts.map((post) => (
                            <Link
                                key={post.id}
                                to={`/publication/${post.id}`}
                                className="flex flex-col items-center gap-2 size-[90%] "
                            >
                                <Card post={post} />
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
