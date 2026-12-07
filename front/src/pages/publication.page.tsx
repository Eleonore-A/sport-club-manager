import { useQuery } from "@tanstack/react-query";
import { getPostById } from "../api/post.api";
import type { Post } from "../types/post.type";
import { useParams } from "react-router";
import InteractionButtons from "../ui/interactions.buttons";
import type { Comment } from "../types/comment.type";
import { getCommentsByPost } from "../api/comment.api";
import { formatDate } from "../utils/format.utils";
import { useState, type UIEvent } from "react";

export default function PublicationPage() {
    const { postId } = useParams();

    const { data: comments, isLoading, error } =
        useQuery<Comment[], Error>({
            queryKey: ['comments', postId],
            queryFn: () => getCommentsByPost(postId!),
            enabled: !!postId
        });

    const { data: post, isLoading: isPostLoading, error: postError } = useQuery<Post, Error>({
        queryKey: ["post", postId],
        queryFn: () => getPostById(postId!),
        enabled: !!postId,
    });

    // Index de l'image actuellement visible dans le carousel
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    // Distance défilée / largeur du carousel = numéro de l'image visible
    function handleCarouselScroll(event: UIEvent<HTMLDivElement>) {
        const carousel = event.currentTarget;
        setActiveImageIndex(Math.round(carousel.scrollLeft / carousel.clientWidth));
    }

    console.log(postId)
    if (isLoading && isPostLoading) { return <span className="loading loading-spinner loading-lg text-[#5B8DB8]" aria-label="Chargement"></span>; }
    if (error && postError) { return <div>Error: {error.message}</div>; }

    return (
        <>
            {post && (
                <>
                    <div className="card bg-base-100 mt-10 w-90 mx-auto">

                        <div className="sticky top-0 z-10 h-0 self-end">

                            <div className="mr-2 translate-y-[calc(22.5rem*9/32-50%)]">
                                <InteractionButtons postId={post.id} />
                            </div>
                        </div>

                        {post.images.length >= 1 ? (
                            <div className="carousel w-full" onScroll={handleCarouselScroll}>
                                {post.images.map((imageUrl, i) => (
                                    <div key={i} className="carousel-item w-full">
                                        <img src={imageUrl} alt="" />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <img src={post.category.banner} alt="" />
                        )}

                        {post.images.length >= 2 && (
                            <div className="flex justify-center gap-2 mt-3">
                                {post.images.map((_, i) => (
                                    <button key={i} className={`size-2 rounded-full cursor-pointer ${i === activeImageIndex ? "bg-[#5B8DB8]" : "bg-[#5B8DB8]/30"}`} aria-label={`Image ${i + 1}`}></button>
                                ))}
                            </div>
                        )}

                        <p>{formatDate(post.postedAt)}</p>

                        <div className="card-body px-0">
                            <h2 className="card-title">{post.title}</h2>
                            <p>{post.body}</p>

                        </div>
                    </div>

                    <div className="card bg-base-100 mt-10 w-90 mx-auto border border-[#5B8DB8]">
                        <div className="flex-1 overflow-y-auto mt-3 px-2">
                            <h3 className="font-bold text-lg text-center shrink-0 after:content-[''] after:block after:w-2/3 after:h-px after:mx-auto after:mt-2 after:bg-[#5B8DB8]/80">Commentaires</h3>
                            {isLoading && <p>Chargement…</p>}
                            {error && <p>Erreur : {error.message}</p>}
                            {comments?.map((comment) => (
                                <div key={comment.id} className="px-1 py-3 after:content-[''] after:block after:w-1/2 after:h-px after:mx-auto after:mt-6 after:bg-[#5B8DB8]/60 last:after:hidden">
                                    <p className="font-bold">{comment.username}</p>
                                    <p className="text-base-content/70">{comment.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )
            }
        </>
    );

}