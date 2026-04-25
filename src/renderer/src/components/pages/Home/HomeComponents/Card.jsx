import { FiCheck } from "react-icons/fi";
import ActionMenu from "./ActionMenu";

const Card = ({
    id,
    refId,
    title,
    description,
    tags = [],
    timestamp,
    theory = "",
    commands = [],
    custom_title = "",
    custom_content = "",
    variant = "grid",
    onDelete,
    onEdit,
    onOpen = () => {},
    isSelected = false,
    selectionMode = false,
    onSelect = () => {},
}) => {

    const isList = variant === "list";

    const tagColors = [
        "bg-blue-500/10 text-blue-400 border-blue-400/20",
        "bg-purple-500/10 text-purple-400 border-purple-400/20",
        "bg-pink-500/10 text-pink-400 border-pink-400/20",
        "bg-green-500/10 text-green-400 border-green-400/20",
        "bg-yellow-500/10 text-yellow-400 border-yellow-400/20",
    ];

    const handleCardClick = () => {
        if (selectionMode) {
            onSelect();
        } else {
            onOpen();
        }
    };

    // ===============================
    // EDIT DATA PACK (FIXED)
    // ===============================
    const handleEdit = () => {
        onEdit?.({
            id,
            refId,
            title,
            description,
            tags,
            timestamp,
            theory,
            commands,
            custom_title,
            custom_content,
        });
    };

    // ===============================
    // LIST VIEW
    // ===============================
    if (isList) {
        return (
            <div
                onClick={handleCardClick}
                className={`relative w-full bg-[#12141c]/70 border select-none border-white/5 rounded-xl px-6 py-2 
                flex items-center justify-between gap-6 transition-all
                hover:border-blue-500/30
                ${selectionMode ? "cursor-pointer" : "cursor-default"}
                ${isSelected ? "ring-2 ring-blue-500 bg-blue-500/5" : ""}
                `}
            >

                {/* checkbox */}
                {selectionMode && (
                    <div
                        onClick={(e) => {
                            e.stopPropagation();
                            onSelect();
                        }}
                        className={`absolute top-2 left-2 z-10 w-4 h-4 rounded-md flex items-center justify-center
                        cursor-pointer border
                        ${
                            isSelected
                                ? "bg-blue-500 border-blue-400"
                                : "bg-[#0f1117]/50 border-white/15"
                        }
                        `}
                    >
                        <FiCheck className={`text-white text-[12px] ${isSelected ? "opacity-100" : "opacity-0"}`} />
                    </div>
                )}

                <div className="flex-1 min-w-0 ml-6">
                    <div className="text-[10px] font-mono text-blue-400/70 mb-1">
                        {refId}
                    </div>

                    <h3 className="text-white text-sm font-semibold truncate">
                        {title}
                    </h3>

                    <p className="text-gray-400 text-xs truncate">
                        {description}
                    </p>
                </div>

                <div className="hidden md:flex gap-2">
                    {tags.map((tag, index) => (
                        <span
                            key={index}
                            className={`px-2 py-0.5 rounded-md text-[9px] font-semibold uppercase border ${tagColors[index % tagColors.length]}`}
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="text-[10px] text-gray-500 font-mono whitespace-nowrap">
                    {timestamp}
                </div>

                <div onClick={(e) => e.stopPropagation()}>
                    <ActionMenu
                        onEdit={handleEdit}
                        onDelete={() => onDelete(id)}
                    />
                </div>
            </div>
        );
    }

    // ===============================
    // GRID VIEW
    // ===============================
    return (
        <div
            onClick={handleCardClick}
            className={`relative bg-[#12141c]/80 backdrop-blur-xl border border-white/10 select-none rounded-2xl p-6 
            hover:border-blue-500/30 transition-all duration-200 group
            ${selectionMode ? "cursor-pointer" : "cursor-default"}
            ${isSelected ? "ring-2 ring-blue-500 bg-blue-500/5" : ""}
            `}
        >

            {selectionMode && (
                <div
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect();
                    }}
                    className={`absolute top-2 left-2 z-10 w-4 h-4 rounded-md flex items-center justify-center
                    cursor-pointer border
                    ${
                        isSelected
                            ? "bg-blue-500 border-blue-400"
                            : "bg-[#0f1117]/50 border-white/15"
                    }
                    `}
                >
                    <FiCheck className={`text-white text-[12px] ${isSelected ? "opacity-100" : "opacity-0"}`} />
                </div>
            )}

            <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-mono text-blue-400/80 uppercase">
                    {refId}
                </span>

                <div onClick={(e) => e.stopPropagation()}>
                    <ActionMenu
                        onEdit={handleEdit}
                        onDelete={() => onDelete(id)}
                    />
                </div>
            </div>

            <h3 className="text-white text-lg font-semibold mb-3">
                {title}
            </h3>

            <p className="text-gray-400 text-xs mb-5 line-clamp-3">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
                {tags.map((tag, index) => (
                    <span
                        key={index}
                        className={`px-3 py-0.5 rounded-lg text-[9px] font-semibold uppercase border ${tagColors[index % tagColors.length]}`}
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-between pt-4 text-[9px] text-gray-600">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                {timestamp}
            </div>
        </div>
    );
};

export default Card;