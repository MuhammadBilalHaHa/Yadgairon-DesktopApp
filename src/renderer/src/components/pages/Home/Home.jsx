import React, { useEffect, useState, useMemo } from 'react';
import Header from './HomeComponents/Header';
import FilterBar from './HomeComponents/FilterBar';
import CardGrid from './HomeComponents/CardGrid';
import Pagination from './HomeComponents/Pagination';
import SelectionPanel from './HomeComponents/SelectionPanel';
import SettingsModal from './HomeComponents/Setting/SettingsModal';
import EditModal from './HomeComponents/EditModal';

const Home = () => {

    // ===============================
    // BASE STATE
    // ===============================
    const [data, setData] = useState([]);

    // ===============================
    // UI STATE
    // ===============================
    const [view, setView] = useState("grid");
    const [selectionMode, setSelectionMode] = useState(false);
    const [selectedCards, setSelectedCards] = useState([]);

    // ===============================
    // FILTER STATE
    // ===============================
    const [activeDirectory, setActiveDirectory] = useState("All Files");
    const [sortType, setSortType] = useState("latest");
    const [search, setSearch] = useState("");
    const [settingsOpen, setSettingsOpen] = useState(false);

    // ===============================
    // PAGINATION
    // ===============================
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;

    // ===============================
    // EDIT STATE
    // ===============================
    const [editingItem, setEditingItem] = useState(null);
    const [editOpen, setEditOpen] = useState(false);

    // ===============================
    // LOAD DATA
    // ===============================
    const fetchTopics = async () => {
        try {
            const topics = await window.api.getAllTopics();

            const formatted = topics.map((t) => ({
                ...t,
                refId: `TOPIC // ${t.id}`,
                timestamp: t.created_at
            }));

            setData(formatted);
        } catch (err) {
            console.error("❌ Failed to load topics:", err);
        }
    };

    useEffect(() => {
        fetchTopics();
    }, []);

    // reset page on filter change
    useEffect(() => {
        setCurrentPage(1);
    }, [search, activeDirectory, sortType]);

    // ===============================
    // FILTER DATA
    // ===============================
    const filteredData = useMemo(() => {
        let result = [...data];

        if (activeDirectory !== "All Files") {
            result = result.filter(item =>
                item.tags?.includes(activeDirectory)
            );
        }

        if (search.trim()) {
            const q = search.toLowerCase();

            result = result.filter(item =>
                item.title?.toLowerCase().includes(q) ||
                item.description?.toLowerCase().includes(q)
            );
        }

        switch (sortType) {
            case "latest":
                result.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
                break;
            case "oldest":
                result.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
                break;
            case "az":
                result.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case "za":
                result.sort((a, b) => b.title.localeCompare(a.title));
                break;
        }

        return result;
    }, [data, activeDirectory, sortType, search]);

    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return filteredData.slice(start, start + itemsPerPage);
    }, [filteredData, currentPage]);

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    // ===============================
    // EDIT HANDLER
    // ===============================
    const handleEdit = (item) => {
        setEditingItem(item);
        setEditOpen(true);
    };

    // ===============================
    // DELETE SINGLE
    // ===============================
    const handleSingleDelete = async (id) => {
        const res = await window.api.deleteTopic(id);

        if (res?.success) {
            setData(prev => prev.filter(i => i.id !== id));
        }
    };

    return (
        <div className="flex flex-col h-screen bg-[#0a0b10] text-gray-300">

            <Header
                search={search}
                setSearch={setSearch}
                data={data}
                setSettingsOpen={setSettingsOpen}
            />

            <main className="flex-1 overflow-y-auto custom-scrollbar">

                <FilterBar
                    data={data}
                    activeDirectory={activeDirectory}
                    setActiveDirectory={setActiveDirectory}
                    sortType={sortType}
                    setSortType={setSortType}
                    search={search}
                    setSearch={setSearch}
                    view={view}
                    onViewChange={setView}
                    selectionMode={selectionMode}
                    setSelectionMode={setSelectionMode}
                />

                <CardGrid
                    data={paginatedData}
                    totalCount={data.length}
                    search={search}
                    activeDirectory={activeDirectory}
                    view={view}
                    selectionMode={selectionMode}
                    selectedCards={selectedCards}
                    onSelect={(id) => {
                        setSelectedCards(prev =>
                            prev.includes(id)
                                ? prev.filter(i => i !== id)
                                : [...prev, id]
                        );
                    }}
                    onDelete={handleSingleDelete}
                    onEdit={handleEdit}
                />

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onNext={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                    onPrev={() => setCurrentPage(p => Math.max(p - 1, 1))}
                />

                <EditModal
                    open={editOpen}
                    item={editingItem}
                    onClose={() => {
                        setEditOpen(false);
                        setEditingItem(null);
                    }}
                    onSave={async (updated) => {

                        await window.api.updateTopic(editingItem.id, updated);

                        setData(prev =>
                            prev.map(i =>
                                i.id === editingItem.id
                                    ? { ...i, ...updated }
                                    : i
                            )
                        );

                        setEditOpen(false);
                        setEditingItem(null);
                    }}
                />

                <SettingsModal
                    open={settingsOpen}
                    onClose={() => setSettingsOpen(false)}
                    fetchTopics={fetchTopics}
                />

            </main>
        </div>
    );
};

export default Home;