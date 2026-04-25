import sqlite3 from "sqlite3";
import path from "path";
import fs from "fs";
import { app } from "electron";

let db;

export function initDB() {
    const dbFolder = path.join(app.getPath("userData"), "db");

    if (!fs.existsSync(dbFolder)) {
        fs.mkdirSync(dbFolder, { recursive: true });
    }

    const dbPath = path.join(dbFolder, "app.db");

    console.log("DB PATH:", dbPath);

    db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
            console.error("❌ DB Connection Error:", err);
        } else {
            console.log("✅ Connected to SQLite DB");
        }
    });

    db.serialize(() => {
        db.run(`PRAGMA foreign_keys = ON`);

        // =======================
        // TOPICS
        // =======================
        db.run(`
            CREATE TABLE IF NOT EXISTS topics (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                theory TEXT NOT NULL,
                custom_title TEXT,
                custom_content TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // =======================
        // TAGS
        // =======================
        db.run(`
            CREATE TABLE IF NOT EXISTS tags (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                topic_id INTEGER,
                tag TEXT,
                FOREIGN KEY(topic_id) REFERENCES topics(id) ON DELETE CASCADE
            )
        `);

        // =======================
        // COMMANDS
        // =======================
        db.run(`
            CREATE TABLE IF NOT EXISTS commands (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                topic_id INTEGER,
                value TEXT,
                position INTEGER,
                FOREIGN KEY(topic_id) REFERENCES topics(id) ON DELETE CASCADE
            )
        `);
    });

    return db;
}

export function getDB() {
    return db;
}