const ActionCard = ({ icon, title, desc, onClick }) => (
    <button
        onClick={onClick}
        className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-[#161821]/60 hover:bg-white/5 transition text-left"
    >
        <div className="text-blue-400 mt-1">{icon}</div>

        <div>
            <div className="text-sm text-white font-medium">{title}</div>
            <div className="text-xs text-gray-400">{desc}</div>
        </div>
    </button>
);

export default ActionCard;