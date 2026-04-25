import { useEffect, useState } from "react";
import { FiChevronDown, FiX, FiSave } from "react-icons/fi";

const EditModal = ({ open, item, onClose, onSave }) => {

    const [form, setForm] = useState({});
    const [original, setOriginal] = useState({});
    const [dirty, setDirty] = useState(false);
    const [saving, setSaving] = useState(false);

    const [openDesc, setOpenDesc] = useState(true);
    const [openTheory, setOpenTheory] = useState(true);
    const [openCustom, setOpenCustom] = useState(true);

    // ===============================
    // INIT DATA
    // ===============================
    useEffect(() => {
        if (item) {
            setForm(item);
            setOriginal(item);
            setDirty(false);
        }
    }, [item]);

    // ===============================
    // CHECK DIRTY STATE
    // ===============================
    useEffect(() => {
        const isChanged = JSON.stringify(form) !== JSON.stringify(original);
        setDirty(isChanged);
    }, [form, original]);

    if (!open) return null;

    // ===============================
    // SAVE HANDLER
    // ===============================
    const handleSave = async () => {
        try {
            setSaving(true);
            await onSave(form);
            setOriginal(form);
            setDirty(false);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center">

            {/* MODAL */}
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-[760px] max-h-[88vh] overflow-hidden bg-[#0B0E14] border border-[#1c2128] rounded-2xl shadow-2xl animate-[fadeIn_0.2s_ease-out] flex flex-col"
            >

                {/* HEADER */}
                <div className="sticky top-0 z-10 bg-[#0B0E14]/90 backdrop-blur border-b border-[#1c2128] px-6 py-4 flex justify-between items-center">

                    <h2 className="text-sm font-semibold text-white tracking-wide">
                        EDIT CARD
                    </h2>

                    <div className="flex items-center gap-4 text-xs">

                        {saving && <span className="text-yellow-400">Saving...</span>}
                        {!saving && dirty && <span className="text-orange-400">Unsaved changes</span>}
                        {!saving && !dirty && <span className="text-green-400">All saved</span>}

                        <button
                            onClick={onClose}
                            className="p-1 hover:bg-white/5 rounded"
                        >
                            <FiX className="text-gray-400 hover:text-white text-lg" />
                        </button>
                    </div>
                </div>

                {/* CONTENT */}
                <div className="p-6 space-y-6 overflow-y-auto">

                    {/* TITLE */}
                    <input
                        value={form.title || ""}
                        onChange={(e) =>
                            setForm({ ...form, title: e.target.value })
                        }
                        className="w-full bg-[#11161c] border border-[#1c2128] rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-blue-500 transition"
                        placeholder="Title"
                    />

                    {/* DESCRIPTION */}
                    <Section
                        title="DESCRIPTION"
                        open={openDesc}
                        setOpen={setOpenDesc}
                    >
                        <textarea
                            value={form.description || ""}
                            onChange={(e) =>
                                setForm({ ...form, description: e.target.value })
                            }
                            className="w-full h-28 bg-black/30 border border-[#1c2128] rounded-lg p-3 text-sm text-white outline-none"
                        />
                    </Section>

                    {/* THEORY */}
                    <Section
                        title="THEORY OF OPERATION"
                        open={openTheory}
                        setOpen={setOpenTheory}
                    >
                        <textarea
                            value={form.theory || ""}
                            onChange={(e) =>
                                setForm({ ...form, theory: e.target.value })
                            }
                            className="w-full h-28 bg-black/30 border border-[#1c2128] rounded-lg p-3 text-sm text-white outline-none"
                        />
                    </Section>

                    {/* CUSTOM */}
                    <Section
                        title="CUSTOM BLOCK"
                        open={openCustom}
                        setOpen={setOpenCustom}
                    >
                        <input
                            value={form.custom_title || ""}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    custom_title: e.target.value,
                                })
                            }
                            className="w-full bg-black/30 border border-[#1c2128] rounded-lg px-3 py-2 text-white text-sm mb-3"
                            placeholder="Custom Title"
                        />

                        <textarea
                            value={form.custom_content || ""}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    custom_content: e.target.value,
                                })
                            }
                            className="w-full h-24 bg-black/30 border border-[#1c2128] rounded-lg p-3 text-sm text-white"
                            placeholder="Custom Content"
                        />
                    </Section>
                </div>

                {/* FOOTER ACTION BAR */}
                <div className="border-t border-[#1c2128] px-6 py-4 flex justify-end bg-[#0B0E14]">

                    <button
                        onClick={handleSave}
                        disabled={!dirty || saving}
                        className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-medium transition
                        ${dirty
                                ? "bg-white text-black hover:bg-gray-200"
                                : "bg-white/10 text-gray-500 cursor-not-allowed"}
                        `}
                    >
                        <FiSave />
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                </div>
            </div>

            {/* ANIMATION */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.96); }
                    to { opacity: 1; transform: scale(1); }
                }
            `}</style>
        </div>
    );
};

// ===============================
// REUSABLE SECTION COMPONENT
// ===============================
const Section = ({ title, open, setOpen, children }) => (
    <div className="bg-[#11161c] border border-[#1c2128] rounded-xl overflow-hidden">

        <div
            onClick={() => setOpen(!open)}
            className="flex justify-between items-center px-5 py-3 cursor-pointer hover:bg-white/5 transition"
        >
            <h2 className="text-xs text-gray-300 font-semibold uppercase tracking-wider">
                {title}
            </h2>

            <FiChevronDown
                className={`text-gray-400 transition-transform duration-200 ${
                    open ? "rotate-180" : ""
                }`}
            />
        </div>

        {open && (
            <div className="px-5 pb-5 border-t border-[#1c2128] pt-3">
                {children}
            </div>
        )}
    </div>
);

export default EditModal;