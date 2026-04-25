import { Link } from 'react-router-dom'
import logo from '../../../../../../public/logo.png'
import { FiSearch, FiPlus, FiSettings } from 'react-icons/fi'
import { useMemo, useState, useEffect, useRef } from 'react'

const Header = ({ search, setSearch, data = [], setSettingsOpen  }) => {

    const [open, setOpen] = useState(false)
    const [debouncedSearch, setDebouncedSearch] = useState("")
    const inputRef = useRef(null)

    // ===============================
    // ✅ DEBOUNCE (150ms)
    // ===============================
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search)
        }, 150)

        return () => clearTimeout(timer)
    }, [search])

    // ===============================
    // ✅ CTRL + K (COMMAND PALETTE)
    // ===============================
    useEffect(() => {
        const handler = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault()
                setOpen(true)
                inputRef.current?.focus()
            }
        }

        window.addEventListener('keydown', handler)
        return () => window.removeEventListener('keydown', handler)
    }, [])

    // ===============================
    // 🔥 SMART SEARCH (DEBOUNCED)
    // ===============================
    const suggestions = useMemo(() => {
        if (!debouncedSearch.trim()) return []

        const q = debouncedSearch.toLowerCase()

        const results = data.filter(item => {
            const inTitle = item.title?.toLowerCase().includes(q)
            const inDesc = item.description?.toLowerCase().includes(q)
            const inTags = item.tags?.some(tag =>
                tag.toLowerCase().includes(q)
            )

            return inTitle || inDesc || inTags
        })

        return results.slice(0, 6)
    }, [debouncedSearch, data])

    return (
        <header className="flex items-center justify-between px-10 py-1.5 bg-[#0D1117]/70 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">

            {/* Logo */}
            <div className="flex items-center">
                <img src={logo} className="w-40 opacity-90 hover:opacity-100 transition" />
            </div>

            {/* ===============================
                🔍 SEARCH
            =============================== */}
            <div className="relative w-[34%]">

                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                    ref={inputRef}
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        setOpen(true)
                    }}
                    onFocus={() => setOpen(true)}
                    onBlur={() => setTimeout(() => setOpen(false), 150)}
                    placeholder="Search (Ctrl + K)..."
                    className="w-full bg-[#161821]/80 border border-white/5 rounded-full py-2 pl-11 pr-4 text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-[#58A6FF]/40"
                />

                {/* ===============================
                    🔥 SUGGESTIONS
                =============================== */}
                {open && debouncedSearch && (
                    <div className="absolute top-full mt-2 w-full bg-[#161821] border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">

                        {suggestions.length === 0 && (
                            <div className="px-4 py-3 text-xs text-gray-500">
                                No results found
                            </div>
                        )}

                        {suggestions.map(item => (
                            <div
                                key={item.id}
                                onClick={() => {
                                    setSearch(item.title)
                                    setOpen(false)
                                }}
                                className="px-4 py-3 cursor-pointer hover:bg-white/5 transition"
                            >
                                <div className="text-sm text-white">
                                    {item.title}
                                </div>

                                <div className="text-[11px] text-gray-400 truncate">
                                    {item.description}
                                </div>

                                <div className="flex gap-1 mt-1 flex-wrap">
                                    {item.tags?.slice(0, 3).map(tag => (
                                        <span
                                            key={tag}
                                            className="text-[10px] px-2 py-0.5 bg-white/5 rounded text-gray-400"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </div>

            <div className="setting-AddButton flex items-center justify-center gap-7">
                <button
                    onClick={() => setSettingsOpen(true)}
                    className="p-2 rounded-lg border border-white/5 bg-[#161821]/60 text-gray-400 hover:text-white"
                >
                    <FiSettings size={16} />
                </button>

                {/* Add Button */}
                <Link to={"/addNew"} className="p-0.5 scale-90 ring-2 rounded-full ring-[#58A6FF]">
                    <button className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-[#58A6FF] text-black hover:bg-[#4c97ea] transition">
                        <FiPlus />
                        Add New
                    </button>
                </Link>
            </div>

        </header>
    )
}

export default Header