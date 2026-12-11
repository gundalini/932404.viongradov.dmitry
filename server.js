const express = require('express');
const path = require('path');
const {
    init,
    createComment,
    getComments,
    deleteComment
} = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

init();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function isNonNegativeInt(value) {
    return typeof value === 'string' && /^\d+$/.test(value);
}

app.get('/api/comments', (req, res) => {
    const { post_id } = req.query;

    if (post_id !== undefined && post_id !== '') {
        if (!isNonNegativeInt(post_id)) {
            return res
                .status(400)
                .json({ error: 'post_id must be a non-negative integer' });
        }

        return res.json(getComments({ post_id: Number(post_id) }));
    }

    res.json(getComments());
});

app.post('/api/comments', (req, res) => {
    const body = req.body || {};
    const { post_id = null, author, content } = body;

    if (typeof content !== 'string' || content.trim() === '') {
        return res.status(400).json({ error: 'content is required' });
    }

    let normalizedPostId = null;
    if (post_id !== null && post_id !== undefined && post_id !== '') {
        const numericPostId = Number(post_id);
        if (!Number.isInteger(numericPostId) || numericPostId < 0) {
            return res
                .status(400)
                .json({ error: 'post_id must be a non-negative integer' });
        }
        normalizedPostId = numericPostId;
    }

    const normalizedAuthor =
        typeof author === 'string' && author.trim() !== ''
            ? author.trim()
            : 'Anonymous';

    const comment = createComment({
        post_id: normalizedPostId,
        author: normalizedAuthor,
        content: content.trim()
    });

    res.status(201).json(comment);
});

app.delete('/api/comments/:id', (req, res) => {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
        return res
            .status(400)
            .json({ error: 'id must be a non-negative integer' });
    }

    const numericId = Number(id);
    if (!deleteComment(numericId)) {
        return res.status(404).json({ error: 'Comment not found' });
    }

    res.json({ message: 'Comment deleted', id: numericId });
});

app.use((err, req, res, next) => {
    const status = err.status || err.statusCode || 500;

    if (status >= 500) {
        console.error(err);
    }

    const message =
        status === 400
            ? 'Invalid JSON body'
            : status >= 500
              ? 'Internal server error'
              : err.message;

    res.status(status).json({ error: message });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
