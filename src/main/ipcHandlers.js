import fs from "fs";
import path from "path";
import { ipcMain, app } from "electron";

const BASE_DIR = path.join(app.getPath("userData"), "app-data");

export function registerIpcHandlers(db) {

    // ===============================
    // 🧹 SAFETY: REMOVE OLD HANDLERS
    // ===============================
    ipcMain.removeHandler("save-topic");
    ipcMain.removeHandler("get-all-topics");

    // ===============================
    // 💾 SAVE TOPIC
    // ===============================
    ipcMain.handle("save-topic", async (event, data) => {
        return new Promise((resolve, reject) => {

            db.run(
                `INSERT INTO topics 
                (title, description, theory, custom_title, custom_content) 
                VALUES (?, ?, ?, ?, ?)`,
                [
                    data.title,
                    data.description || "",
                    data.theory || "",
                    data.custom?.title || "",
                    data.custom?.content || ""
                ],
                function (err) {
                    if (err) return reject(err);

                    const topicId = this.lastID;

                    try {

                        // ======================
                        // TAGS
                        // ======================
                        if (data.tags?.length) {
                            const stmt = db.prepare(
                                `INSERT INTO tags (topic_id, tag) VALUES (?, ?)`
                            );

                            data.tags.forEach(tag => {
                                stmt.run(topicId, tag);
                            });

                            stmt.finalize();
                        }

                        // ======================
                        // COMMANDS
                        // ======================
                        if (data.commands?.length) {
                            const stmt = db.prepare(
                                `INSERT INTO commands (topic_id, value, position) VALUES (?, ?, ?)`
                            );

                            data.commands.forEach((cmd, i) => {
                                if (cmd.value?.trim()) {
                                    stmt.run(topicId, cmd.value, i);
                                }
                            });

                            stmt.finalize();
                        }

                        resolve({ success: true, topicId });

                    } catch (error) {
                        reject(error);
                    }
                }
            );
        });
    });

    // ===============================
    // 📥 GET ALL TOPICS
    // ===============================
    ipcMain.handle("get-all-topics", async () => {
        return new Promise((resolve, reject) => {

            db.all(
                `SELECT * FROM topics ORDER BY id DESC`,
                [],
                (err, topics) => {
                    if (err) return reject(err);

                    if (!topics.length) return resolve([]);

                    const result = [];
                    let pending = topics.length;

                    topics.forEach((topic) => {

                        const topicData = {
                            ...topic,
                            tags: [],
                            commands: []
                        };

                        // ======================
                        // TAGS
                        // ======================
                        db.all(
                            `SELECT tag FROM tags WHERE topic_id = ?`,
                            [topic.id],
                            (err, tags) => {
                                if (err) return reject(err);

                                topicData.tags = tags.map(t => t.tag);

                                // ======================
                                // COMMANDS
                                // ======================
                                db.all(
                                    `SELECT value, position 
                                     FROM commands 
                                     WHERE topic_id = ? 
                                     ORDER BY position ASC`,
                                    [topic.id],
                                    (err, cmds) => {
                                        if (err) return reject(err);

                                        topicData.commands = cmds;

                                        result.push(topicData);
                                        pending--;

                                        if (pending === 0) {
                                            resolve(result);
                                        }
                                    }
                                );
                            }
                        );
                    });
                }
            );
        });
    });

    // ===============================
// 🗑️ DELETE TOPIC
// ===============================
ipcMain.removeHandler("delete-topic");

ipcMain.handle("delete-topic", async (event, topicId) => {
    return new Promise((resolve, reject) => {

        // First delete related data (important if no FK constraints)
        db.run(`DELETE FROM tags WHERE topic_id = ?`, [topicId], (err) => {
            if (err) return reject(err);

            db.run(`DELETE FROM commands WHERE topic_id = ?`, [topicId], (err) => {
                if (err) return reject(err);

                // Finally delete the topic
                db.run(`DELETE FROM topics WHERE id = ?`, [topicId], function (err) {
                    if (err) return reject(err);

                    resolve({
                        success: true,
                        deletedId: topicId
                    });
                });
            });
        });
    });
});

ipcMain.handle("delete-multiple-topics", async (event, ids) => {
    try {
        const placeholders = ids.map(() => "?").join(",");

        await db.run(
            `DELETE FROM topics WHERE id IN (${placeholders})`,
            ids
        );

        return { success: true };
    } catch (err) {
        console.error(err);
        return { success: false };
    }
});

// ===============================
// 📤 EXPORT TOPICS
// ===============================
ipcMain.removeHandler("export-topics");

ipcMain.handle("export-topics", async () => {
    try {
        const topics = await new Promise((resolve, reject) => {
            db.all(`SELECT * FROM topics`, [], (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });

        // attach tags + commands
        const fullData = [];

        for (const topic of topics) {

            const tags = await new Promise((res, rej) => {
                db.all(`SELECT tag FROM tags WHERE topic_id=?`, [topic.id], (e, r) => {
                    if (e) rej(e);
                    else res(r.map(t => t.tag));
                });
            });

            const commands = await new Promise((res, rej) => {
                db.all(
                    `SELECT value, position FROM commands WHERE topic_id=? ORDER BY position ASC`,
                    [topic.id],
                    (e, r) => {
                        if (e) rej(e);
                        else res(r);
                    }
                );
            });

            fullData.push({
                ...topic,
                tags,
                commands
            });
        }

        const { dialog } = require("electron");

        const { filePath } = await dialog.showSaveDialog({
            defaultPath: "topics-backup.json",
            filters: [{ name: "JSON", extensions: ["json"] }]
        });

        if (!filePath) return { success: false };

        fs.writeFileSync(filePath, JSON.stringify(fullData, null, 2));

        return { success: true };

    } catch (err) {
        console.error(err);
        return { success: false };
    }
});

// ===============================
// 📥 IMPORT TOPICS (PRO VERSION)
// ===============================
ipcMain.removeHandler("import-topics");

ipcMain.handle("import-topics", async (event, jsonContent) => {
    try {
        const data = JSON.parse(jsonContent);

        if (!Array.isArray(data)) {
            throw new Error("Invalid file format");
        }

        // ======================
        // 🔥 TRANSACTION START
        // ======================
        await new Promise((resolve, reject) => {
            db.run("BEGIN TRANSACTION", (err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        for (const topic of data) {

            // ======================
            // 🔥 DUPLICATE CHECK
            // ======================
            const exists = await new Promise((resolve, reject) => {
                db.get(
                    `SELECT id FROM topics WHERE title = ? AND description = ?`,
                    [topic.title, topic.description || ""],
                    (err, row) => {
                        if (err) reject(err);
                        else resolve(row);
                    }
                );
            });

            if (exists) continue;

            // ======================
            // INSERT TOPIC
            // ======================
            const topicId = await new Promise((resolve, reject) => {
                db.run(
                    `INSERT INTO topics 
                    (title, description, theory, custom_title, custom_content) 
                    VALUES (?, ?, ?, ?, ?)`,
                    [
                        topic.title,
                        topic.description || "",
                        topic.theory || "",
                        topic.custom_title || "",
                        topic.custom_content || ""
                    ],
                    function (err) {
                        if (err) reject(err);
                        else resolve(this.lastID);
                    }
                );
            });

            // ======================
            // TAGS
            // ======================
            if (topic.tags?.length) {
                const stmt = db.prepare(
                    `INSERT INTO tags (topic_id, tag) VALUES (?, ?)`
                );

                for (const tag of topic.tags) {
                    stmt.run(topicId, tag);
                }

                stmt.finalize();
            }

            // ======================
            // COMMANDS
            // ======================
            if (topic.commands?.length) {
                const stmt = db.prepare(
                    `INSERT INTO commands (topic_id, value, position) VALUES (?, ?, ?)`
                );

                topic.commands.forEach((cmd, i) => {
                    stmt.run(topicId, cmd.value, i);
                });

                stmt.finalize();
            }
        }

        // ======================
        // 🔥 COMMIT TRANSACTION
        // ======================
        await new Promise((resolve, reject) => {
            db.run("COMMIT", (err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        // 🔥 REALTIME UPDATE
        event.sender.send("topics-updated");

        return { success: true };

    } catch (err) {
        console.error("IMPORT ERROR:", err);

        // rollback safety
        db.run("ROLLBACK");

        return { success: false, error: err.message };
    }
});

// ===============================
// 💣 DELETE ALL TOPICS
// ===============================
ipcMain.removeHandler("delete-all-topics");

ipcMain.handle("delete-all-topics", async () => {
    try {
        await new Promise((res, rej) => {
            db.run(`DELETE FROM tags`, err => err ? rej(err) : res());
        });

        await new Promise((res, rej) => {
            db.run(`DELETE FROM commands`, err => err ? rej(err) : res());
        });

        await new Promise((res, rej) => {
            db.run(`DELETE FROM topics`, err => err ? rej(err) : res());
        });

        return { success: true };

    } catch (err) {
        console.error(err);
        return { success: false };
    }
});

// ===============================
// ✏️ UPDATE TOPIC (FULL EDIT)
// ===============================
ipcMain.removeHandler("update-topic");

ipcMain.handle("update-topic", async (event, topicId, data) => {
    return new Promise((resolve, reject) => {

        db.serialize(() => {

            db.run("BEGIN TRANSACTION");

            // ======================
            // 1. UPDATE MAIN TOPIC
            // ======================
            db.run(
                `UPDATE topics 
                 SET title = ?, 
                     description = ?, 
                     theory = ?, 
                     custom_title = ?, 
                     custom_content = ?
                 WHERE id = ?`,
                [
                    data.title || "",
                    data.description || "",
                    data.theory || "",
                    data.custom_title || "",
                    data.custom_content || "",
                    topicId
                ],
                function (err) {
                    if (err) {
                        db.run("ROLLBACK");
                        return reject(err);
                    }

                    // ======================
                    // 2. RESET TAGS
                    // ======================
                    db.run(`DELETE FROM tags WHERE topic_id = ?`, [topicId], (err) => {
                        if (err) {
                            db.run("ROLLBACK");
                            return reject(err);
                        }

                        if (data.tags?.length) {
                            const stmt = db.prepare(
                                `INSERT INTO tags (topic_id, tag) VALUES (?, ?)`
                            );

                            data.tags.forEach(tag => {
                                stmt.run(topicId, tag);
                            });

                            stmt.finalize();
                        }

                        // ======================
                        // 3. RESET COMMANDS
                        // ======================
                        db.run(`DELETE FROM commands WHERE topic_id = ?`, [topicId], (err) => {
                            if (err) {
                                db.run("ROLLBACK");
                                return reject(err);
                            }

                            if (data.commands?.length) {
                                const stmt = db.prepare(
                                    `INSERT INTO commands (topic_id, value, position) VALUES (?, ?, ?)`
                                );

                                data.commands.forEach((cmd, i) => {
                                    if (cmd.value?.trim()) {
                                        stmt.run(topicId, cmd.value, i);
                                    }
                                });

                                stmt.finalize();
                            }

                            // ======================
                            // COMMIT
                            // ======================
                            db.run("COMMIT", (err) => {
                                if (err) {
                                    db.run("ROLLBACK");
                                    return reject(err);
                                }

                                resolve({
                                    success: true,
                                    updatedId: topicId
                                });
                            });
                        });
                    });
                }
            );
        });
    });
});

}