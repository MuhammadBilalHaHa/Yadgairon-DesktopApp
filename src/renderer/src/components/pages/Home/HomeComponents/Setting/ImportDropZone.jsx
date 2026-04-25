import { useRef, useState } from "react";
import { FiUpload, FiCheck, FiLoader, FiAlertCircle } from "react-icons/fi";

const ImportDropZone = ({fetchTopics}) => {
    const [dragging, setDragging] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fileName, setFileName] = useState("");
    const [status, setStatus] = useState(null); // success | error

    const inputRef = useRef();

const handleFile = async (file) => {
    if (!file) return;

    if (!file.name.endsWith(".json")) {
        setStatus("error");
        return;
    }

    setFileName(file.name);
    setLoading(true);
    setStatus(null);

    try {
        // ✅ READ FILE CONTENT (REAL FIX)
        const text = await file.text();

        // ✅ SEND JSON CONTENT (NOT PATH)
        const res = await window.api.importTopics?.(text);

        if (res?.success) {
            setStatus("success");
            fetchTopics()
        } else {
            setStatus("error");
            console.error(res?.error);
        }

    } catch (err) {
        console.error(err);
        setStatus("error");
    }

    setLoading(false);
};

    return (
        <div
            onDragOver={(e) => {
                e.preventDefault();
                if (!loading) setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                if (!loading) handleFile(e.dataTransfer.files[0]);
            }}
            onClick={() => !loading && inputRef.current.click()}
            className={`flex flex-col items-center justify-center text-center p-6 rounded-xl border-2 border-dashed cursor-pointer transition
            ${dragging
                    ? "border-blue-400 bg-blue-500/10"
                    : "border-white/10 bg-[#161821]/60 hover:bg-white/5"
                }
            ${loading ? "opacity-60 cursor-not-allowed" : ""}
            `}
        >

            {/* ICON */}
            <div className="mb-2">
                {loading && <FiLoader className="animate-spin text-blue-400" size={22} />}
                {status === "success" && <FiCheck className="text-green-400" size={22} />}
                {status === "error" && <FiAlertCircle className="text-red-400" size={22} />}
                {!loading && !status && <FiUpload className="text-blue-400" size={22} />}
            </div>

            {/* TEXT */}
            <p className="text-sm text-white">
                {loading
                    ? "Importing..."
                    : status === "success"
                        ? "Import successful"
                        : status === "error"
                            ? "Import failed"
                            : "Drag & drop JSON file"}
            </p>

            {/* FILE NAME */}
            {fileName && !loading && (
                <p className="text-xs text-gray-400 mt-1 truncate">
                    {fileName}
                </p>
            )}

            {!fileName && !loading && (
                <p className="text-xs text-gray-400 mt-1">
                    or click to browse
                </p>
            )}

            <input
                ref={inputRef}
                type="file"
                accept=".json"
                hidden
                onChange={(e) => handleFile(e.target.files[0])}
            />
        </div>
    );
};

export default ImportDropZone;