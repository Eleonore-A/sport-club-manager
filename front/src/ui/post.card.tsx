
import { formatCount, formatDate } from "../utils/format.utils";
import type { Post } from "../types/post.type";

interface CardProps {
    post: Post
}


export default function Card(props: CardProps) {



    return (
        <>


            <div className="card bg-base-100 shadow-md border-2 border-[#5B8DB8] " >
                <p className="ml-2 text-sm">Publié le {formatDate(props.post.postedAt)}</p>
                <img className="rounded-lg mx-2 mt-1" src={props.post.images.length>=1 ? props.post.images[0] : props.post.category.banner} alt=""/>
                <div className="card-body pb-3">
                    <h2 className="card-title text-xl line-clamp-2">{props.post.title}</h2>
                    <p className="text-base-content/70 text-lg line-clamp-10">{props.post.body}</p>

                    <div className="flex justify-end items-center gap-4">
                        <div className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 24 24"><title>heart</title><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.41 19.968C7.59 17.858 2 13.035 2 8.694C2 5.826 4.105 3.5 7 3.5c1.5 0 3 .5 5 2.5c2-2 3.5-2.5 5-2.5c2.895 0 5 2.326 5 5.194c0 4.34-5.59 9.164-8.41 11.274c-.95.71-2.23.71-3.18 0" /></svg>
                            <p className="font-semibold">{formatCount(props.post.likesCount)}</p>
                        </div>
                        <div className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="2em" height="2em" viewBox="0 0 24 24"><title>comment</title><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" /></svg>
                            <p className="font-semibold">{formatCount(props.post.commentsCount)}</p>
                        </div>
                    </div>
                </div>
            </div>






        </>
    )
};
