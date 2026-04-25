import { Link } from "react-router-dom";
import { useFormContext } from "react-hook-form";

export default function Footer() {
    const {
        formState: { isValid, isSubmitting, errors }
    } = useFormContext();

    const hasErrors = Object.keys(errors).length > 0;

    return (
        <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">

            {/* STATUS */}
            <div className="text-xs text-gray-500">
                {isSubmitting
                    ? "Saving..."
                    : hasErrors
                        ? "Fix errors before saving"
                        : "Ready to save"}
            </div>

            <div className="flex items-center gap-3">

                {/* CANCEL */}
                <Link
                    to={"/"}
                    className="px-5 py-1 text-md rounded-full text-gray-400 hover:text-white border border-white/10 hover:border-white/20 hover:-translate-y-0.5 transition"
                >
                    Cancel
                </Link>

                {/* SAVE */}
                <button
                    type="submit"
                    disabled={!isValid || isSubmitting}
                    className={`px-16 py-1 text-md rounded-full font-medium transition
                        ${isValid
                            ? "bg-white text-black hover:bg-gray-200 hover:-translate-y-0.5"
                            : "bg-white/10 text-gray-500 cursor-not-allowed"
                        }
                    `}
                >
                    {isSubmitting ? "Saving..." : "Save"}
                </button>

            </div>
        </div>
    );
}