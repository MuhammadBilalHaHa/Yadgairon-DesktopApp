import React, { useState, useRef, useEffect } from "react";
import { MdMoreHoriz, MdDeleteOutline, MdEdit } from "react-icons/md";

const ActionMenu = ({ onEdit, onDelete }) => {
    const [open, setOpen] = useState(false);
    const [openUp, setOpenUp] = useState(false);

    const menuRef = useRef();
    const buttonRef = useRef();

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleToggle = (e) => {
        e.stopPropagation();

        const rect = buttonRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;

        setOpenUp(spaceBelow < 120);
        setOpen((prev) => !prev);
    };

    return (
        <div className="relative" ref={menuRef}>

            <button
                ref={buttonRef}
                onClick={handleToggle}
                className="p-1 rounded-md hover:bg-white/5 text-gray-500 hover:text-white transition"
            >
                <MdMoreHoriz size={18} />
            </button>

            {open && (
                <div
                    className={`absolute right-0 w-40 bg-[#1a1d26] border border-white/10 
                    rounded-xl shadow-xl z-50 overflow-hidden
                    ${openUp ? "bottom-8 mb-2" : "top-8 mt-2"}`}
                >

                    {/* EDIT */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setOpen(false);
                            onEdit?.();
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                    >
                        <MdEdit size={16} /> Edit
                    </button>

                    {/* DELETE */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setOpen(false);
                            onDelete?.();
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
                    >
                        <MdDeleteOutline size={16} /> Delete
                    </button>

                </div>
            )}
        </div>
    );
};

export default ActionMenu;