import React, { useState } from 'react'
import { FiSliders, FiChevronDown, FiGrid, FiList } from 'react-icons/fi'
import { MdSelectAll } from 'react-icons/md'
import Tippy from '@tippyjs/react'
import 'tippy.js/dist/tippy.css'

const FilterBar = ({
  directories = [],
  activeDirectory,
  setActiveDirectory,

  sortType,
  setSortType,

  view,
  onViewChange,

  selectionMode,
  setSelectionMode
}) => {

  const [dirOpen, setDirOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)

  return (
    <div className="flex items-center justify-between px-10 py-6">

      {/* =========================
          DIRECTORY (DROPDOWN)
      ========================= */}
      <div className="flex items-center gap-6">

        <span className="text-[10px] font-bold text-gray-500 tracking-[0.25em] uppercase">
          Directory
        </span>

        <div className="relative">
          <button
            onClick={() => setDirOpen(prev => !prev)}
            className="flex items-center gap-2 text-xs px-4 py-2 rounded-lg bg-[#161821]/60 border border-white/5 text-gray-300 hover:text-white"
          >
            <span>{activeDirectory}</span>
            <FiChevronDown size={12} />
          </button>

          {dirOpen && (
            <div className="absolute left-0 mt-2 w-44 max-h-60 overflow-y-auto bg-[#161821] border border-white/10 rounded-lg shadow-lg z-50">

              {directories.map(dir => (
                <button
                  key={dir}
                  onClick={() => {
                    setActiveDirectory(dir)
                    setDirOpen(false)
                  }}
                  className={`w-full text-left px-4 py-2 text-xs capitalize transition
                    ${activeDirectory === dir
                      ? 'text-white bg-white/10'
                      : 'text-gray-300 hover:bg-white/5'}`}
                >
                  {dir}
                </button>
              ))}

            </div>
          )}
        </div>

      </div>

      {/* =========================
          RIGHT SIDE
      ========================= */}
      <div className="flex items-center gap-3">

        {/* Selection */}
        <Tippy content="Selection Mode">
          <button
            onClick={() => setSelectionMode(prev => !prev)}
            className={`p-2 rounded-lg border transition
            ${selectionMode
                ? 'bg-blue-500/20 text-blue-400 border-blue-400/40'
                : 'bg-[#161821]/60 text-gray-400 border-white/5 hover:text-white'}`}
          >
            <MdSelectAll size={16} />
          </button>
        </Tippy>

        {/* VIEW */}
        <div className="flex items-center bg-[#161821]/60 border border-white/5 rounded-lg">

          <Tippy content="Grid View">
            <button
              onClick={() => onViewChange('grid')}
              className={`p-2 rounded-md transition
              ${view === 'grid'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'text-gray-400 hover:text-white'}`}
            >
              <FiGrid size={14} />
            </button>
          </Tippy>

          <Tippy content="List View">
            <button
              onClick={() => onViewChange('list')}
              className={`p-2 rounded-md transition
              ${view === 'list'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'text-gray-400 hover:text-white'}`}
            >
              <FiList size={14} />
            </button>
          </Tippy>

        </div>

        {/* =========================
            SORT DROPDOWN
        ========================= */}
        <div className="relative">
          <button
            onClick={() => setSortOpen(prev => !prev)}
            className="flex w-25 items-center gap-2 text-[11px] text-gray-400 border border-white/5 px-4 py-2 rounded-lg bg-[#161821]/60 hover:text-white"
          >
            <FiSliders size={14} />
            <span>{sortType.toUpperCase()}</span>
            <FiChevronDown size={12} />
          </button>

          {sortOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-[#161821] border border-white/10 rounded-lg shadow-lg z-50">
              {[
                { label: 'Latest', value: 'latest' },
                { label: 'Oldest', value: 'oldest' },
                { label: 'A → Z', value: 'az' },
                { label: 'Z → A', value: 'za' },
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => {
                    setSortType(option.value) // ✅ direct state
                    setSortOpen(false)
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-gray-300 hover:bg-white/5"
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default FilterBar