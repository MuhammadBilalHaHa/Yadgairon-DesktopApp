import { useState, useMemo, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { MdAdd, MdClose } from "react-icons/md";

export default function TagSection() {
    const { watch, setValue } = useFormContext();

    const tags = watch("tags") || [];

    const [input, setInput] = useState("");
    const [editing, setEditing] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [error, setError] = useState("");

    const TAG_POOL = [
    "wifi", "android", "network", "security", "api",
    "react", "javascript", "nodejs", "hacking", "linux",
];

const TAG_COLORS = [
    { bg: "bg-[#0f1f17]", border: "border-[#1f3a2d]", text: "text-[#4ade80]" },
    { bg: "bg-[#151a2e]", border: "border-[#2a3353]", text: "text-[#7aa2f7]" },
    { bg: "bg-[#1f1612]", border: "border-[#3a2a1f]", text: "text-[#f59e0b]" },
    { bg: "bg-[#1a141f]", border: "border-[#33213a]", text: "text-[#c084fc]" },
];

const getColor = (i) => TAG_COLORS[i % TAG_COLORS.length];

    const inputRef = useRef();
    const MAX_TAGS = 10;

    const suggestions = useMemo(() => {
        if (!input) return [];
        return TAG_POOL.filter(
            (tag) =>
                tag.toLowerCase().includes(input.toLowerCase()) &&
                !tags.includes(tag)
        ).slice(0, 6);
    }, [input, tags]);

    const addTag = (value) => {
        const tag = (value || input).trim().toLowerCase();

        if (!tag) return;

        if (tag.length < 2) {
            return setError("Tag too short");
        }

        if (tags.includes(tag)) {
            return setError("Tag already added");
        }

        if (tags.length >= MAX_TAGS) {
            return setError("Max 10 tags allowed");
        }

        const updated = [...tags, tag];
        setValue("tags", updated, { shouldValidate: true });

        setInput("");
        setActiveIndex(0);
        setError("");

        setTimeout(() => inputRef.current?.focus(), 0);
    };

    const removeTag = (i) => {
        const updated = tags.filter((_, index) => index !== i);
        setValue("tags", updated, { shouldValidate: true });
    };

    return (
        <section className="mb-8">

            <div className="flex items-center gap-3 flex-wrap">

                {/* TAGS */}
                {tags.map((tag, i) => {
                    const c = getColor(i);
                    return (
                        <div
                            key={i}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs
                            ${c.bg} ${c.border} ${c.text}`}
                        >
                            <span className="text-[10px] opacity-80">#</span>
                            {tag}
                            <MdClose
                                onClick={() => removeTag(i)}
                                className="ml-1 opacity-60 hover:opacity-100 cursor-pointer"
                            />
                        </div>
                    );
                })}

                {/* ADD BUTTON */}
                {!editing && (
                    <button
                    type="button" 
                        onClick={() => {
                            setEditing(true);
                            setTimeout(() => inputRef.current?.focus(), 0);
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full 
                        bg-[#161b22] text-gray-500 text-xs hover:text-gray-300"
                    >
                        <MdAdd /> Add Tag
                    </button>
                )}

                {/* INPUT */}
                {editing && (
                    <div className="relative">

                        <input
                            ref={inputRef}
                            value={input}
                            onBlur={() => setTimeout(() => setEditing(false), 150)}
                            onChange={(e) => {
                                setInput(e.target.value);
                                setError(""); // clear while typing
                            }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    addTag(suggestions[activeIndex]);
                                }
                                if (e.key === "ArrowDown") {
                                    setActiveIndex((prev) =>
                                        prev < suggestions.length - 1 ? prev + 1 : prev
                                    );
                                }
                                if (e.key === "ArrowUp") {
                                    setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
                                }
                                if (e.key === "Escape") setEditing(false);
                            }}
                            placeholder="tag..."
                            className="px-3 py-1.5 rounded-full bg-[#161b22] text-gray-300 text-xs outline-none"
                        />

                        {/* ERROR */}
                        {error && (
                            <p className="text-red-400 text-[11px] mt-1 ml-1">
                                {error}
                            </p>
                        )}

                        {/* DROPDOWN */}
                        {suggestions.length > 0 && (
                            <div className="absolute left-0 top-full mt-2 w-64 bg-[#161b22] border border-gray-800 rounded-md overflow-hidden shadow-lg z-50">

                                {suggestions.map((tag, i) => {
                                    const isActive = i === activeIndex;

                                    return (
                                        <div
                                            key={i}
                                            onMouseDown={() => addTag(tag)}
                                            className={`px-3 py-2 text-sm cursor-pointer flex items-center gap-2
                                            ${isActive ? "bg-[#1c2128]" : "hover:bg-[#1c2128]"}`}
                                        >
                                            <span className="text-gray-500 text-xs">#</span>

                                            <span className="text-gray-300">
                                                {tag.split(new RegExp(`(${input})`, "gi")).map((part, idx) =>
                                                    part.toLowerCase() === input.toLowerCase() ? (
                                                        <span key={idx} className="text-white font-medium">
                                                            {part}
                                                        </span>
                                                    ) : part
                                                )}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                    </div>
                )}
            </div>
        </section>
    );
}