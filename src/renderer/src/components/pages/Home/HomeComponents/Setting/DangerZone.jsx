import { useState, useEffect } from "react";

const DangerZone = ({ fetchTopics }) => {
    const [open, setOpen] = useState(false);
    const [confirmText, setConfirmText] = useState("");
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    const requiredText = "DELETE ALL";

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    const handleDelete = async () => {
        if (confirmText !== requiredText || loading) return;

        try {
            setLoading(true);

            const res = await window.api?.deleteAllTopics?.();

            if (res?.success) {
                setLoading(false);
                setDone(true);

                // refresh data immediately
                fetchTopics?.();

                // show DONE for 2s
                setTimeout(() => {
                    setDone(false);
                    setOpen(false);
                    setConfirmText("");
                }, 2000);
            } else {
                setLoading(false);
            }
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    return (
        <>
            {/* TRIGGER */}
            <div className="mt-4 p-4 rounded-xl border border-red-500/20 bg-red-500/5">
                <p className="text-sm text-red-400 mb-3 font-medium">
                    Danger Zone
                </p>

                <button
                    onClick={() => setOpen(true)}
                    className="text-sm px-4 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition"
                >
                    Delete All Topics
                </button>
            </div>

            {/* MODAL */}
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">

                    {/* BACKDROP */}
                    <div
                        onClick={() => !loading && setOpen(false)}
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                    />

                    {/* MODAL BOX */}
                    <div className="relative w-full max-w-md mx-4 bg-[#11161c] border border-[#1c2128] rounded-2xl shadow-2xl p-6">

                        <h2 className="text-lg font-semibold text-red-400">
                            Delete All Topics
                        </h2>

                        <p className="text-sm text-gray-400 mt-2">
                            This action is permanent and cannot be undone.
                        </p>

                        <div className="mt-5">
                            <p className="text-xs text-gray-500 mb-2">
                                Type{" "}
                                <span className="text-red-400 font-mono">
                                    {requiredText}
                                </span>{" "}
                                to confirm
                            </p>

                            <input
                                value={confirmText}
                                onChange={(e) => setConfirmText(e.target.value)}
                                disabled={loading || done}
                                className="w-full px-3 py-2 rounded-lg bg-[#0B0E14] border border-[#1c2128] text-white text-sm outline-none focus:border-red-500 disabled:opacity-50"
                                placeholder="Type DELETE ALL"
                            />
                        </div>

                        {/* ACTIONS */}
                        <div className="flex justify-end gap-3 mt-6">

                            <button
                                onClick={() => setOpen(false)}
                                disabled={loading}
                                className="px-4 py-2 text-sm text-gray-400 hover:text-white"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                disabled={confirmText !== requiredText || loading || done}
                                className={`
                                    px-4 py-2 text-sm rounded-lg transition min-w-[120px]
                                    ${done
                                        ? "bg-green-500 text-black"
                                        : confirmText === requiredText
                                            ? "bg-red-500 text-black hover:bg-red-400"
                                            : "bg-red-500/30 text-red-300 cursor-not-allowed"
                                    }
                                `}
                            >
                                {loading && !done && "Deleting..."}
                                {!loading && done && "Done!"}
                                {!loading && !done && "Confirm Delete"}
                            </button>

                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default DangerZone;