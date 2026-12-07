import { Link } from "react-router";

export default function NavbarTop() {

    return (

        //TODO:  ajouter la condition d'affichage de l'indicateur de notification

        <nav className="navbar sticky top-0 z-50 bg-base-100 border-b rounded-b-[25px] border-[#F28C28] ">
            <div className="navbar-start">
                <div className="chat">
                    <div className="indicator">


                        <Link to="/">
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-10" viewBox="0 0 640 640"><path fill="#5B8DB8" d="M416 208C416 305.2 330 384 224 384C197.3 384 171.9 379 148.8 370L67.2 413.2C57.9 418.1 46.5 416.4 39 409C31.5 401.6 29.8 390.1 34.8 380.8L70.4 313.6C46.3 284.2 32 247.6 32 208C32 110.8 118 32 224 32C330 32 416 110.8 416 208zM416 576C321.9 576 243.6 513.9 227.2 432C347.2 430.5 451.5 345.1 463 229.3C546.3 248.5 608 317.6 608 400C608 439.6 593.7 476.2 569.6 505.6L605.2 572.8C610.1 582.1 608.4 593.5 601 601C593.6 608.5 582.1 610.2 572.8 605.2L491.2 562C468.1 571 442.7 576 416 576z" /></svg>
                        </Link>
                        <span className="badge badge-xs bg-[#F28C28] indicator-item mr-1.5"></span>
                    </div>
                </div>
            </div>
            <div className="navbar-center">

                <div className="logo">
                    <Link to="/">
                        <img src={"./scm-logo.png"} alt="Home" className="size-15 " />
                    </Link>
                </div>
            </div>
            <div className="navbar-end">


                <div className="indicator">
                    <Link to="/">
                        <svg xmlns="http://www.w3.org/2000/svg" className="size-10" viewBox="0 0 640 640"><path fill="#5B8DB8" d="M320 64C302.3 64 288 78.3 288 96L288 99.2C215 114 160 178.6 160 256L160 277.7C160 325.8 143.6 372.5 113.6 410.1L103.8 422.3C98.7 428.6 96 436.4 96 444.5C96 464.1 111.9 480 131.5 480L508.4 480C528 480 543.9 464.1 543.9 444.5C543.9 436.4 541.2 428.6 536.1 422.3L526.3 410.1C496.4 372.5 480 325.8 480 277.7L480 256C480 178.6 425 114 352 99.2L352 96C352 78.3 337.7 64 320 64zM258 528C265.1 555.6 290.2 576 320 576C349.8 576 374.9 555.6 382 528L258 528z" /></svg>
                        <span className="badge badge-xs bg-[#F28C28] indicator-item mr-1.5"></span>
                    </Link>

                </div>

            </div>
        </nav>
    );
}
