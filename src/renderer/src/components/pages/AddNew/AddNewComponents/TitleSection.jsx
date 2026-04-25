import { useFormContext } from "react-hook-form";

const TitleSection = () => {
    const {
        register,
        formState: { errors }
    } = useFormContext();

    return (
        <div className="mb-6">
            {/* TITLE */}
            <input
                type="text"
                placeholder="Topic Title"
                {...register("title", {
                    required: "Title is required"
                })}
                className="w-full text-3xl font-bold bg-transparent outline-none text-white mb-1"
            />
            {errors?.title && (
                <p className="text-red-400 text-xs mb-2">
                    {errors.title.message}
                </p>
            )}

            {/* DESCRIPTION */}
            <textarea
                placeholder="Description..."
                {...register("description", {
                    required: "Description is required",
                    minLength: {
                        value: 10,
                        message: "Write at least 10 characters"
                    }
                })}
                className="w-full bg-transparent outline-none text-gray-400 resize-none"
            />
            {errors?.description && (
                <p className="text-red-400 text-xs mt-1">
                    {errors.description.message}
                </p>
            )}
        </div>
    );
};

export default TitleSection;