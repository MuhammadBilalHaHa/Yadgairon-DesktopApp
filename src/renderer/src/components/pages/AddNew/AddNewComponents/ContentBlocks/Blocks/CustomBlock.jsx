import { useFormContext } from "react-hook-form";

export default function CustomBlock() {
    const {
        register,
        formState: { errors }
    } = useFormContext();

    return (
        <div className="group relative bg-[#0f141b] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-all">

            {/* HEADER */}
            <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase tracking-[0.25em] text-gray-500">
                    Custom Block
                </span>
            </div>

            {/* TITLE */}
            <input
                {...register("custom.title", {
                    required: "Title is required"
                })}
                placeholder="Block title..."
                className="w-full bg-transparent text-sm font-semibold text-gray-200 placeholder:text-gray-500 outline-none mb-1"
            />
            {errors?.custom?.title && (
                <p className="text-red-400 text-xs mb-2">
                    {errors.custom.title.message}
                </p>
            )}

            {/* DIVIDER */}
            <div className="h-px w-full bg-white/5 mb-3" />

            {/* CONTENT */}
            <textarea
                {...register("custom.content", {
                    required: "Content is required",
                    minLength: {
                        value: 10,
                        message: "Write at least 10 characters"
                    }
                })}
                placeholder="Write custom content..."
                rows={4}
                className="w-full bg-transparent text-sm text-gray-300 placeholder:text-gray-500 outline-none resize-none leading-relaxed"
            />
            {errors?.custom?.content && (
                <p className="text-red-400 text-xs mt-2">
                    {errors.custom.content.message}
                </p>
            )}
        </div>
    );
}