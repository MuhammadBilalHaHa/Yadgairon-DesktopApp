import { contextBridge, ipcRenderer } from "electron";

console.log("🔥 PRELOAD LOADED");

contextBridge.exposeInMainWorld("api", {

    saveTopic: async (data) => {
        return await ipcRenderer.invoke("save-topic", data);
    },

    getAllTopics: async () => {
        return await ipcRenderer.invoke("get-all-topics");
    },

    deleteTopic: async (topicId) => {
        return await ipcRenderer.invoke("delete-topic", topicId);
    },

    deleteMultipleTopics: async (ids) => {
        return await ipcRenderer.invoke("delete-multiple-topics", ids);
    },

    exportTopics: () => ipcRenderer.invoke("export-topics"),

    importTopics: async (filePath) => {
        return await ipcRenderer.invoke("import-topics", filePath);
    },

    deleteAllTopics: () => ipcRenderer.invoke("delete-all-topics"),

    updateTopic: async (topicId, data) => {
        return await ipcRenderer.invoke("update-topic", topicId, data);
    },
});