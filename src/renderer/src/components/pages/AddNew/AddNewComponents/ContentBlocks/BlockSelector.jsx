import { FiFileText, FiTerminal, FiFolder } from "react-icons/fi";

const blocks = [
    { name: "Theory", icon: FiFileText, locked: true },
    { name: "Commands", icon: FiTerminal },
    { name: "Custom", icon: FiFolder },
];

const BlockSelector = ({ activeBlocks, setActiveBlocks }) => {
    const toggleBlock = (name, locked) => {
        if (locked) return;

        setActiveBlocks((prev) =>
            prev.includes(name)
                ? prev.filter((b) => b !== name)
                : [...prev, name]
        );
    };

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {blocks.map((block) => {
                const Icon = block.icon;
                const isActive = activeBlocks.includes(block.name);

                return (
                    <button
                        key={block.name}
                        type="button"
                        onClick={() => toggleBlock(block.name, block.locked)}
                        className={`flex flex-col items-center justify-center p-6 rounded-xl border transition-all duration-300
                        ${isActive
                                ? "border-[#58A6FF] bg-[#0f1722] text-white"
                                : "border-gray-800 text-gray-400 hover:border-gray-500 hover:text-white"
                            }`}
                    >
                        <Icon
                            size={26}
                            className={`mb-3 ${isActive ? "text-[#58A6FF]" : "text-gray-500"
                                }`}
                        />

                        <span className="text-xs uppercase tracking-widest font-semibold">
                            {block.name}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default BlockSelector;