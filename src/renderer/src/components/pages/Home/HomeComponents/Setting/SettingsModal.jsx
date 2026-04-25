import React, { useState } from "react";
import { MdClose } from "react-icons/md";
import { FiDatabase, FiInfo, FiDownload } from "react-icons/fi";

import SidebarItem from "./SidebarItem";
import Section from "./Section";
import ActionCard from "./ActionCard";
import ImportDropZone from "./ImportDropZone";
import DangerZone from "./DangerZone";

const SettingsModal = ({ open, onClose, fetchTopics }) => {
    const [activeTab, setActiveTab] = useState("data");

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

            {/* BACKDROP */}
            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* PANEL */}
            <div className="relative w-[720px] h-[520px] flex overflow-hidden rounded-2xl border border-white/10 bg-[#0D1117]/95 backdrop-blur-xl shadow-[0_0_80px_rgba(0,0,0,0.6)]">

                {/* SIDEBAR */}
                <div className="w-48 border-r border-white/5 p-4 flex flex-col gap-2 bg-[#0D1117]/60">

                    <SidebarItem
                        icon={<FiDatabase />}
                        label="Data"
                        active={activeTab === "data"}
                        onClick={() => setActiveTab("data")}
                    />

                    <SidebarItem
                        icon={<FiInfo />}
                        label="About"
                        active={activeTab === "about"}
                        onClick={() => setActiveTab("about")}
                    />

                </div>

                {/* CONTENT */}
                <div className="flex-1 p-6 overflow-y-auto">

                    {/* HEADER */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-white capitalize">
                            {activeTab}
                        </h2>

                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-white/5"
                        >
                            <MdClose />
                        </button>
                    </div>

                    {/* DATA TAB */}
                    {activeTab === "data" && (
                        <Section>

                            <ActionCard
                                icon={<FiDownload />}
                                title="Export Data"
                                desc="Download all topics as JSON."
                                onClick={() => window.api.exportTopics?.()}
                            />

                            <ImportDropZone fetchTopics={fetchTopics} />

                            <DangerZone fetchTopics={fetchTopics} />

                        </Section>
                    )}

                    {/* ABOUT TAB */}
                    {activeTab === "about" && (
                        <Section>
                            <div className="space-y-2">
                                <h2 className="text-sm font-semibold text-white tracking-wide">
                                    Yadgairon
                                </h2>

                                <p className="text-xs text-gray-400 leading-relaxed">
                                    Version 1.0 <br />
                                    Built by Muhammad Bilal for managing technical knowledge,
                                    ideas, and structured learning in a simple and elegant way.
                                </p>
                            </div>
                        </Section>
                    )}

                </div>

            </div>
        </div>
    );
};

export default SettingsModal;