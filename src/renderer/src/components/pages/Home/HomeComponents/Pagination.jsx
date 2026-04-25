import React from "react";

const Pagination = ({
    currentPage = 1,
    totalPages = 1,
    onNext = () => {},
    onPrev = () => {},
}) => {

    const isFirstPage = currentPage <= 1;
    const isLastPage = currentPage >= totalPages;

    if (!totalPages || totalPages <= 1) return null;

    return (
        <footer className="flex items-center justify-between px-8 py-4 border-t border-white/5 bg-[#0a0b10] text-[10px] font-mono text-gray-500">

            {/* LEFT CONTROLS */}
            <div className="flex gap-6 uppercase tracking-widest items-center">

                {/* PREV BUTTON */}
                <button
                    onClick={onPrev}
                    disabled={isFirstPage}
                    className={`transition-colors ${
                        isFirstPage
                            ? "opacity-30 cursor-not-allowed"
                            : "hover:text-white"
                    }`}
                >
                    ◀ PREV
                </button>

                {/* PAGE INDICATOR */}
                <span>
                    SEGMENT:{" "}
                    <span className="text-white">
                        {String(currentPage).padStart(2, "0")}
                    </span>{" "}
                    / {String(totalPages).padStart(2, "0")}
                </span>

                {/* NEXT BUTTON */}
                <button
                    onClick={onNext}
                    disabled={isLastPage}
                    className={`transition-colors ${
                        isLastPage
                            ? "opacity-30 cursor-not-allowed"
                            : "hover:text-white"
                    }`}
                >
                    NEXT ▶
                </button>
            </div>

            {/* RIGHT STATUS */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    SYSTEM STABLE
                </div>

                <div className="text-gray-700">
                    // V2.04 PREMIUM
                </div>
            </div>
        </footer>
    );
};

export default Pagination;