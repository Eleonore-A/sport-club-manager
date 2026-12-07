import { useRef } from "react";
import { useState } from "react";


// étape 2a : importer useRef depuis react (tout en haut du fichier)

export default function InteractionsButtons({ postId }: { postId: number }) {

    // étape 2b : créer une ref pour la modale de partage

    const shareModalRef = useRef<HTMLDialogElement>(null);
    const shareLinkRef = useRef<HTMLInputElement>(null);
    const commentModalRef = useRef<HTMLDialogElement>(null);
    const [copied, setCopied] = useState(false);
    const buttonStyle = "btn btn-circle btn-ghost size-10 bg-white border-[#F28C28]";
    const iconStyle = "size-[80%]"





    return (
        <span className="flex flex-col gap-3">
            {/* bouton PARTAGE : au clic, ouvrir la modale de partage */}
            <button className={buttonStyle} onClick={() => shareModalRef.current?.showModal()}>
                <svg xmlns="http://www.w3.org/2000/svg" className={iconStyle} viewBox="0 0 640 640"><path fill="rgb(44, 46, 47)" d="M371.8 82.4C359.8 87.4 352 99 352 112L352 192L240 192C142.8 192 64 270.8 64 368C64 481.3 145.5 531.9 164.2 542.1C166.7 543.5 169.5 544 172.3 544C183.2 544 192 535.1 192 524.3C192 516.8 187.7 509.9 182.2 504.8C172.8 496 160 478.4 160 448.1C160 395.1 203 352.1 256 352.1L352 352.1L352 432.1C352 445 359.8 456.7 371.8 461.7C383.8 466.7 397.5 463.9 406.7 454.8L566.7 294.8C579.2 282.3 579.2 262 566.7 249.5L406.7 89.5C397.5 80.3 383.8 77.6 371.8 82.6z" /></svg>
            </button>


            <button className={buttonStyle} onClick={() => { commentModalRef.current?.showModal(); }}>
                <svg xmlns="http://www.w3.org/2000/svg" className={iconStyle} viewBox="0 0 640 640"><path fill="rgb(44, 46, 47)" d="M576 304C576 436.5 461.4 544 320 544C282.9 544 247.7 536.6 215.9 523.3L97.5 574.1C88.1 578.1 77.3 575.8 70.4 568.3C63.5 560.8 62 549.8 66.8 540.8L115.6 448.6C83.2 408.3 64 358.3 64 304C64 171.5 178.6 64 320 64C461.4 64 576 171.5 576 304z" /></svg>
            </button>

            {/* bouton LIKE : à brancher plus tard */}
            <button className={buttonStyle} onClick={() => { }}>
                <svg xmlns="http://www.w3.org/2000/svg" className={iconStyle} viewBox="0 0 640 640"><path fill="rgb(44, 46, 47)" d="M305 151.1L320 171.8L335 151.1C360 116.5 400.2 96 442.9 96C516.4 96 576 155.6 576 229.1L576 231.7C576 343.9 436.1 474.2 363.1 529.9C350.7 539.3 335.5 544 320 544C304.5 544 289.2 539.4 276.9 529.9C203.9 474.2 64 343.9 64 231.7L64 229.1C64 155.6 123.6 96 197.1 96C239.8 96 280 116.5 305 151.1z" /></svg>
            </button>



            <dialog className="modal" ref={shareModalRef}>
                <div className="modal-box border-2 border-[#F28C28]">
                    <h3 className="font-bold text-lg">Partager</h3>

                    <div className="flex items-center gap-3 py-4">
                        <input ref={shareLinkRef} className="flex-1 bg-base-200 border border-base-300 focus:border-[#5B8DB8] focus:outline-none rounded px-2 py-1" readOnly value={`${window.location.origin}/posts/${postId}`} />

                        <button className="btn border-[#F28C28]" onClick={() => {
                            window.navigator.clipboard.writeText(shareLinkRef.current?.value || "").then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) })
                        }}>{copied ? "Copié !" : "Copier"}</button>
                    </div>

                </div>

                <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                </form>
            </dialog>

            <dialog className="modal modal-bottom" ref={commentModalRef}>
                <div className="modal-box [--modal-tl:32px] [--modal-tr:32px]  max-h-[70vh] flex flex-col border-2 border-b-0 border-[#F28C28]">

                    <h3 className="font-bold text-lg text-center shrink-0">Publier un commentaire</h3>


                    <textarea className="textarea m-auto my-2 resize-none focus:outline-none border-[#5B8DB8] field-sizing-content max-h-40 rounded-2xl" placeholder="Ton commentaire"></textarea>

                    <button className="btn btn-wide rounded-2xl m-auto bg-transparent border-[#F28C28]">Publier</button>

                </div>

                <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                </form>
            </dialog>

        </span >
    )
};