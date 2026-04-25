import { MdArrowBack, MdMoreVert } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="flex items-center justify-between mb-10">

            {/* LEFT SIDE */}
            <div className="flex items-center gap-4">

                {/* Back Button */}
                <Link to={"/"}
                    className="flex items-center justify-center w-9 h-9 rounded-md border border-gray-800 
                     text-gray-400 hover:text-white hover:border-gray-700 
                     transition-all duration-200"
                >
                    <MdArrowBack className="text-lg" />
                </Link>

                {/* Title */}
                <div className="flex flex-col leading-tight">
                    <span className="text-[11px] uppercase tracking-widest text-gray-500 font-medium">
                        Create
                    </span>
                    <h1 className="text-lg font-semibold text-white">
                        New Topic
                    </h1>
                </div>

            </div>


        </header>
    );
}