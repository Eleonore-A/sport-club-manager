import { NavLink } from "react-router";



//TODO: change the link to paths
export default function NavbarBottom() {

    const activeIndicator = "after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1.5 after:h-1 after:w-6 after:rounded-full after:bg-[#F28C28]"

    return (
        <nav className="fixed flex justify-around w-full bottom-0 py-2 bg-base-100 border-t border-[#F28C28] rounded-t-[25px] text-[#5B8DB8]">

            <NavLink to="/calendar" className={({ isActive }) =>
                `relative ${isActive ? activeIndicator : ""}`}>

                <svg xmlns="http://www.w3.org/2000/svg" className="size-10" viewBox="0 0 640 640"><path fill="currentColor" d="M224 64C206.3 64 192 78.3 192 96L192 128L160 128C124.7 128 96 156.7 96 192L96 240L544 240L544 192C544 156.7 515.3 128 480 128L448 128L448 96C448 78.3 433.7 64 416 64C398.3 64 384 78.3 384 96L384 128L256 128L256 96C256 78.3 241.7 64 224 64zM96 288L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 288L96 288z" /></svg>


            </NavLink>

            <NavLink to="/team" className={({ isActive }) =>
                `relative ${isActive ? activeIndicator : ""}`}>

                <svg xmlns="http://www.w3.org/2000/svg" className="size-10" viewBox="0 0 640 640"><path fill="currentColor" d="M320.2 176C364.4 176 400.2 140.2 400.2 96L453.7 96C470.7 96 487 102.7 499 114.7L617.6 233.4C630.1 245.9 630.1 266.2 617.6 278.7L566.9 329.4C554.4 341.9 534.1 341.9 521.6 329.4L480.2 288L480.2 512C480.2 547.3 451.5 576 416.2 576L224.2 576C188.9 576 160.2 547.3 160.2 512L160.2 288L118.8 329.4C106.3 341.9 86 341.9 73.5 329.4L22.9 278.6C10.4 266.1 10.4 245.8 22.9 233.3L141.5 114.7C153.5 102.7 169.8 96 186.8 96L240.3 96C240.3 140.2 276.1 176 320.3 176z" /></svg>

            </NavLink>

            <NavLink to="/" end className={({ isActive }) =>
                `relative ${isActive ? activeIndicator : ""}`}>

                <svg xmlns="http://www.w3.org/2000/svg" className="size-10" viewBox="0 0 640 640"><path fill="currentColor" d="M341.8 72.6C329.5 61.2 310.5 61.2 298.3 72.6L74.3 280.6C64.7 289.6 61.5 303.5 66.3 315.7C71.1 327.9 82.8 336 96 336L112 336L112 512C112 547.3 140.7 576 176 576L464 576C499.3 576 528 547.3 528 512L528 336L544 336C557.2 336 569 327.9 573.8 315.7C578.6 303.5 575.4 289.5 565.8 280.6L341.8 72.6zM304 384L336 384C362.5 384 384 405.5 384 432L384 528L256 528L256 432C256 405.5 277.5 384 304 384z" /></svg>

            </NavLink>

            <NavLink to="/gallery" className={({ isActive }) =>
                `relative ${isActive ? activeIndicator : ""}`}>

                <svg xmlns="http://www.w3.org/2000/svg" className="size-10" viewBox="0 0 640 640"><path fill="currentColor" d="M128 160C128 124.7 156.7 96 192 96L512 96C547.3 96 576 124.7 576 160L576 416C576 451.3 547.3 480 512 480L192 480C156.7 480 128 451.3 128 416L128 160zM56 192C69.3 192 80 202.7 80 216L80 512C80 520.8 87.2 528 96 528L456 528C469.3 528 480 538.7 480 552C480 565.3 469.3 576 456 576L96 576C60.7 576 32 547.3 32 512L32 216C32 202.7 42.7 192 56 192zM224 224C241.7 224 256 209.7 256 192C256 174.3 241.7 160 224 160C206.3 160 192 174.3 192 192C192 209.7 206.3 224 224 224zM420.5 235.5C416.1 228.4 408.4 224 400 224C391.6 224 383.9 228.4 379.5 235.5L323.2 327.6L298.7 297C294.1 291.3 287.3 288 280 288C272.7 288 265.8 291.3 261.3 297L197.3 377C191.5 384.2 190.4 394.1 194.4 402.4C198.4 410.7 206.8 416 216 416L488 416C496.7 416 504.7 411.3 508.9 403.7C513.1 396.1 513 386.9 508.4 379.4L420.4 235.4z" /></svg>

            </NavLink>

            <NavLink to="/profile" className={({ isActive }) =>
                `relative ${isActive ? activeIndicator : ""}`}>

                <svg xmlns="http://www.w3.org/2000/svg" className="size-10" viewBox="0 0 640 640"><path fill="currentColor" d="M463 448.2C440.9 409.8 399.4 384 352 384L288 384C240.6 384 199.1 409.8 177 448.2C212.2 487.4 263.2 512 320 512C376.8 512 427.8 487.3 463 448.2zM64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320zM320 336C359.8 336 392 303.8 392 264C392 224.2 359.8 192 320 192C280.2 192 248 224.2 248 264C248 303.8 280.2 336 320 336z" /></svg>

            </NavLink>
        </nav>)
}
