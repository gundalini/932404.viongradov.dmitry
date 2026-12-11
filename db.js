const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'comments.db');

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(DB_PATH);

function init() {
    db.exec(`
        CREATE TABLE IF NOT EXISTS comments (
            id         INTEGER PRIMARY KEY AUTOINCREMENT,
            post_id    INTEGER,
            author     TEXT,
            content    TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
}

function getCommentById(id) {
    return db.prepare('SELECT * FROM comments WHERE id = ?').get(id);
}

function createComment({ post_id = null, author = 'Anonymous', content }) {
    const result = db
        .prepare('INSERT INTO comments (post_id, author, content) VALUES (?, ?, ?)')
        .run(post_id, author, content);

    return getCommentById(Number(result.lastInsertRowid));
}

function getComments({ post_id } = {}) {
    if (post_id !== undefined && post_id !== null) {
        return db
            .prepare(
                'SELECT * FROM comments WHERE post_id = ? ORDER BY created_at DESC, id DESC'
            )
            .all(post_id);
    }

    return db
        .prepare('SELECT * FROM comments ORDER BY created_at DESC, id DESC')
        .all();
}

function deleteComment(id) {
    const result = db.prepare('DELETE FROM comments WHERE id = ?').run(id);
    return result.changes > 0;
}

module.exports = {
    init,
    createComment,
    getComments,
    getCommentById,
    deleteComment
};
