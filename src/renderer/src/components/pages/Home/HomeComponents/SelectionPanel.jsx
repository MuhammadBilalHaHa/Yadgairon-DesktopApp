import React, { useState, useRef, useEffect } from "react";
import {
    MdSelectAll,
    MdCheckBox,
    MdDeleteOutline,
    MdClose,
    MdDragIndicator
} from "react-icons/md";

const SelectionPanel = ({
    selectedCount = 0,
    total = 0,
    onClose,
    onSelectAll,
    onDelete
}) => {

    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [confirm, setConfirm] = useState(false);
    const dragging = useRef(false);

    const startDrag = () => dragging.current = true;

    const handleMove = (e) => {
        if (!dragging.current) return;
        setPos(prev => ({
            x: prev.x + e.movementX,
            y: prev.y + e.movementY
        }));
    };

    const stopDrag = () => dragging.current = false;

    useEffect(() => {
        window.addEventListener("mousemove", handleMove);
        window.addEventListener("mouseup", stopDrag);
        return () => {
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("mouseup", stopDrag);
        };
    }, []);

    const allSelected = total > 0 && selectedCount === total;

    return (
        <div
            style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
            className="absolute top-30 right-20 z-50
            bg-[#161821]/95 backdrop-blur-md
            border border-white/10
            rounded-xl px-3 py-1.5 flex items-center gap-3 shadow-lg"
        >

            {/* DRAG */}
            <div
                onMouseDown={startDrag}
                className="cursor-grab active:cursor-grabbing text-gray-500 hover:text-white transition"
            >
                <MdDragIndicator size={16} />
            </div>

            {/* INFO */}
            <div className="text-sm text-white/90 font-medium">
                {selectedCount}/{total}
            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-2">

                {/* SELECT TOGGLE ICON */}
                <button
                    onClick={onSelectAll}
                    className={`
                        p-1.5 rounded-md transition
                        ${allSelected
                            ? "text-white bg-white/10"
                            : "text-gray-400 hover:text-white hover:bg-white/5"}
                    `}
                >
                    {allSelected ? (
                        <MdCheckBox size={16} />
                    ) : (
                        <MdSelectAll size={16} />
                    )}
                </button>

                {/* DELETE */}
                {!confirm ? (
                    <button
                        onClick={() => setConfirm(true)}
                        className="p-1.5 rounded-md text-red-400 hover:text-red-300 hover:bg-red-500/10 transition"
                    >
                        <MdDeleteOutline size={16} />
                    </button>
                ) : (
                    <div className="flex items-center gap-1 text-xs">
                        <button
                            onClick={() => {
                                onDelete();
                                setConfirm(false);
                            }}
                            className="px-2 py-0.5 rounded bg-red-500/15 text-red-400 hover:bg-red-500/25"
                        >
                            Yes
                        </button>
                        <button
                            onClick={() => setConfirm(false)}
                            className="px-2 py-0.5 rounded text-gray-400 hover:text-white"
                        >
                            No
                        </button>
                    </div>
                )}
            </div>

            {/* CLOSE */}
            <button
                onClick={onClose}
                className="text-gray-500 hover:text-white transition"
            >
                <MdClose size={16} />
            </button>

        </div>
    );
};

export default SelectionPanel;