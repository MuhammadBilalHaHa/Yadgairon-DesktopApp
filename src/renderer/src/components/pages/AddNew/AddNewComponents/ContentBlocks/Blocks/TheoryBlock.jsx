import { useFormContext } from "react-hook-form";

export default function TheoryBlock() {
    const {
        register,
        formState: { errors }
    } = useFormContext();

    return (
        <div className="group relative bg-[#0f141b] border border-white/5 rounded-xl p-5 transition-all duration-300 hover:border-white/10">

            {/* Top Bar */}
            <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.25em] text-gray-500">
                    Theory
                </span>
            </div>

            {/* Textarea */}
            <textarea
                {...register("theory", {
                    required: "Theory is required",
                    minLength: {
                        value: 10,
                        message: "Write at least 10 characters"
                    }
                })}
                placeholder="Write your theory here..."
                className="
                    w-full min-h-[120px]
                    bg-transparent
                    text-sm text-gray-200
                    placeholder:text-gray-500
                    outline-none resize-none
                    leading-relaxed
                "
            />

            {/* ERROR */}
            {errors?.theory && (
                <p className="text-red-400 text-xs mt-2">
                    {errors.theory.message}
                </p>
            )}

            {/* Bottom subtle line */}
            <div className="mt-4 h-px w-full from-transparent via-white/10 to-transparent opacity-40" />
        </div>
    );
}