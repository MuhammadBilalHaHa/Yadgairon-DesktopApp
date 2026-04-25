import { useState, useRef } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import {
    MdAdd,
    MdArrowUpward,
    MdArrowDownward,
    MdContentPaste,
    MdBackspace
} from "react-icons/md";
import { FiX } from "react-icons/fi";

export default function CommandsBlock() {
    const { control, register, setValue, watch } = useFormContext();

    const { fields, append, remove, move } = useFieldArray({
        control,
        name: "commands"
    });

    const [reorderMode, setReorderMode] = useState(false);
    const inputRefs = useRef([]);

    const commands = watch("commands");

    // ENTER → ADD NEW
    const handleEnter = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            append({ value: "" });
        }
    };

    // PASTE
    const handlePaste = async (index) => {
        try {
            const text = await navigator.clipboard.readText();
            if (!text) return;

            setValue(`commands.${index}.value`, text, {
                shouldValidate: true
            });
        } catch (err) {
            console.error("Paste failed", err);
        }
    };

    // CLEAR
    const handleClear = (index) => {
        setValue(`commands.${index}.value`, "", {
            shouldValidate: true
        });
    };

    return (
        <div className="group relative bg-[#0f141b] border border-white/5 rounded-xl p-5">

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase tracking-[0.25em] text-gray-500">
                    Commands
                </span>

                <button
                    type="button"
                    onClick={() => setReorderMode(!reorderMode)}
                    className={`text-xs px-3 py-1 rounded-md border transition ${reorderMode
                        ? "border-blue-400 text-blue-400"
                        : "border-white/10 text-gray-500 hover:text-white"
                        }`}
                >
                    Reorder
                </button>
            </div>

            {/* LIST */}
            <div className="space-y-2">
                {fields.map((field, i) => (
                    <div
                        key={field.id}
                        className="flex items-center bg-black/30 border border-white/5 rounded-md px-3 py-2 hover:border-white/10 transition group"
                    >
                        <span className="text-green-400 text-sm mr-2">$</span>

                        {/* INPUT */}
                        <input
                            ref={(el) => (inputRefs.current[i] = el)}
                            {...register(`commands.${i}.value`, {
                                minLength: {
                                    value: 2,
                                    message: "Too short"
                                }
                            })}
                            onKeyDown={handleEnter}
                            placeholder="Enter command..."
                            className="bg-transparent w-full text-sm outline-none text-gray-200"
                        />

                        {/* MOVE */}
                        {reorderMode && (
                            <div className="flex items-center mr-2 gap-1 text-gray-500">
                                {i > 0 && (
                                    <button
                                        onClick={() => move(i, i - 1)}
                                        className="hover:text-white"
                                    >
                                        <MdArrowUpward size={14} />
                                    </button>
                                )}
                                {i < fields.length - 1 && (
                                    <button
                                        onClick={() => move(i, i + 1)}
                                        className="hover:text-white"
                                    >
                                        <MdArrowDownward size={14} />
                                    </button>
                                )}
                            </div>
                        )}

                        {/* PASTE / CLEAR */}
                        <button
                            type="button"
                            onClick={() =>
                                commands?.[i]?.value
                                    ? handleClear(i)
                                    : handlePaste(i)
                            }
                            className="ml-1 text-gray-500 hover:scale-110"
                        >
                            {commands?.[i]?.value ? (
                                <MdBackspace size={16} />
                            ) : (
                                <MdContentPaste size={16} />
                            )}
                        </button>

                        {/* DELETE */}
                        {fields.length > 1 && (
                            <button
                                type="button"
                                onClick={() => remove(i)}
                                className="ml-1 text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
                            >
                                <FiX size={16} />
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {/* ADD */}
            <button
                type="button"
                onClick={() => append({ value: "" })}
                className="mt-4 w-full flex items-center justify-center gap-2 py-2 text-sm text-gray-400 hover:text-white border border-dashed border-white/10 rounded-md hover:border-white/20 transition"
            >
                <MdAdd size={16} />
                Add Command
            </button>

            <div className="mt-4 h-px w-full from-transparent via-white/10 to-transparent opacity-40" />
        </div>
    );
}