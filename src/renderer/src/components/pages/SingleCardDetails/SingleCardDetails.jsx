import React, { useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiCopy,
  FiDownload,
  FiChevronDown,
} from "react-icons/fi";
import { MdArrowBack } from "react-icons/md";

const TAG_COLORS = [
  "bg-blue-500/10 text-blue-400",
  "bg-green-500/10 text-green-400",
  "bg-yellow-500/10 text-yellow-400",
  "bg-purple-500/10 text-purple-400",
  "bg-pink-500/10 text-pink-400",
  "bg-cyan-500/10 text-cyan-400",
  "bg-orange-500/10 text-orange-400",
];

const SingleCardDetails = () => {
  const { state } = useLocation();
  const printRef = useRef();

  const [openDesc, setOpenDesc] = useState(true);
  const [openTheory, setOpenTheory] = useState(true);
  const [openCommands, setOpenCommands] = useState(true);
  const [openCustom, setOpenCustom] = useState(true);

  if (!state) return <div className="text-white p-10">No data</div>;

  const {
    title = "",
    description = "",
    tags = [],
    theory = "",
    commands = [],
    timestamp = "",
    custom_title = "",
    custom_content = "",
  } = state;

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0a0b10] text-white">

      {/* HEADER */}
      <div className="sticky top-0 z-50 backdrop-blur-md bg-[#0B0E14]/80 border-b border-[#1c2128] px-6 py-4 flex items-center justify-between">

        <Link
          to="/"
          className="flex items-center justify-center w-9 h-9 rounded-md border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
        >
          <MdArrowBack className="text-lg" />
        </Link>

        <h1 className="text-lg font-semibold truncate max-w-[60%]">
          {title}
        </h1>

        <FiDownload
          onClick={handleExportPDF}
          className="text-gray-400 hover:text-white cursor-pointer"
        />
      </div>

      {/* CONTENT */}
      <div ref={printRef} className="max-w-5xl mx-auto px-6 pt-14 pb-10">

        {/* TAGS */}
        <div className="flex flex-wrap gap-3 mb-10">
          {tags.map((tag, i) => (
            <span
              key={i}
              className={`px-3 py-1 rounded-full text-xs font-medium ${TAG_COLORS[i % TAG_COLORS.length]}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* DESCRIPTION */}
        <Section title="DESCRIPTION" open={openDesc} setOpen={setOpenDesc}>
          {description}
        </Section>

        {/* THEORY */}
        <Section title="THEORY OF OPERATION" open={openTheory} setOpen={setOpenTheory}>
          {theory}
        </Section>

        {/* COMMANDS */}
        {commands.length > 0 && (
          <Section title="DEPLOYMENT COMMANDS" open={openCommands} setOpen={setOpenCommands}>
            {commands.map((cmd, i) => (
              <div key={i} className="mb-4">
                <p className="text-[10px] text-gray-500 mb-2">
                  STEP {String(i + 1).padStart(2, "0")}
                </p>

                <div className="flex justify-between bg-[#0B0E14] border border-[#1c2128] rounded-md px-4 py-3">
                  <span className="font-mono text-sm text-blue-400">
                    {cmd.value}
                  </span>

                  <FiCopy
                    onClick={() => navigator.clipboard.writeText(cmd.value)}
                    className="text-gray-500 hover:text-white cursor-pointer"
                  />
                </div>
              </div>
            ))}
          </Section>
        )}

        {/* CUSTOM */}
        {custom_title && custom_content && (
          <Section title={custom_title} open={openCustom} setOpen={setOpenCustom}>
            {custom_content}
          </Section>
        )}

      </div>
    </div>
  );
};

// SECTION COMPONENT
const Section = ({ title, open, setOpen, children }) => (
  <div className="bg-[#11161c] border border-[#1c2128] rounded-xl mb-8">

    <div
      onClick={() => setOpen(!open)}
      className="flex justify-between px-6 py-4 cursor-pointer"
    >
      <h2 className="text-sm font-semibold text-gray-300 uppercase">
        {title}
      </h2>

      <FiChevronDown className={`${open ? "rotate-180" : ""}`} />
    </div>

    {open && (
      <div className="px-6 pb-6 border-t border-[#1c2128] pt-4 text-sm text-gray-300">
        {children}
      </div>
    )}

  </div>
);

export default SingleCardDetails;