const SidebarItem = ({ icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition
        ${active
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:text-white hover:bg-white/5"}`}
    >
        <span className="text-base">{icon}</span>
        {label}
    </button>
);

export default SidebarItem;