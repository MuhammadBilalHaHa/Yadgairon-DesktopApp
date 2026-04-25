import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiInbox, FiSearch, FiTag, FiPlus } from "react-icons/fi";
import Card from "./Card";

const CardGrid = ({
    data,
    totalCount = 0, // 🔥 original data length
    search = "",
    activeDirectory = "All Files",

    view,
    selectionMode,
    selectedCards,
    onSelect,
    onDelete,
    onEdit   
}) => {

    const navigate = useNavigate();
    const containerRef = useRef(null);

    if (!data) return null;

    // ===============================
    // 🔥 EMPTY STATES (SMART)
    // ===============================
    if (data.length === 0) {

        // 1. NO DATA AT ALL
        if (totalCount === 0) {
            return (
                <EmptyUI
                    icon={<FiInbox size={28} />}
                    title="No Topics Yet"
                    desc="Start building your technical archive by adding your first topic."
                    action={() => navigate("/addNew")}
                    actionText="Create First Topic"
                />
            );
        }

        // 2. SEARCH EMPTY
        if (search.trim()) {
            return (
                <EmptyUI
                    icon={<FiSearch size={28} />}
                    title="No Results Found"
                    desc={`No matches for "${search}". Try different keywords.`}
                />
            );
        }

        // 3. FILTER EMPTY
        if (activeDirectory !== "All Files") {
            return (
                <EmptyUI
                    icon={<FiTag size={28} />}
                    title="No Items in This Tag"
                    desc={`No topics found under "${activeDirectory}".`}
                />
            );
        }
    }

    // ===============================
    // NORMAL GRID
    // ===============================
    return (
        <div ref={containerRef} className="relative overflow-hidden">

            <div
                className={
                    view === "grid"
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-5"
                        : "flex flex-col gap-4 p-7"
                }
            >
                {data.map((item) => (
                    <Card
                        key={item.id}
                        {...item}
                        variant={view}

                        selectionMode={selectionMode}
                        isSelected={selectedCards.includes(item.id)}
                        onSelect={() => onSelect(item.id)}

                        onDelete={onDelete}
                        onEdit={onEdit} 

                        onOpen={() =>
                            navigate(`/singleCardDetails/${item.id}`, {
                                state: item,
                            })
                        }
                    />
                ))}
            </div>

        </div>
    );
};

// ===============================
// REUSABLE EMPTY COMPONENT
// ===============================
const EmptyUI = ({ icon, title, desc, action, actionText }) => (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center relative">

        {/* Glow */}
        <div className="absolute w-[280px] h-[280px] bg-blue-500/10 blur-3xl rounded-full" />

        {/* Icon */}
        <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-2xl bg-[#161821]/80 border border-white/5 mb-5 text-gray-400">
            {icon}
        </div>

        {/* Title */}
        <h2 className="text-lg font-semibold text-white mb-2">
            {title}
        </h2>

        {/* Desc */}
        <p className="text-sm text-gray-400 max-w-sm mb-6">
            {desc}
        </p>

        {/* CTA */}
        {action && (
            <button
                onClick={action}
                className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-[#58A6FF] text-black hover:bg-[#4c97ea] transition"
            >
                <FiPlus />
                {actionText}
            </button>
        )}
    </div>
);

export default CardGrid;