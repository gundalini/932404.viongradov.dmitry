const addForm = document.getElementById('addForm');
const postIdInput = document.getElementById('postId');
const authorInput = document.getElementById('author');
const contentInput = document.getElementById('content');
const filterPostId = document.getElementById('filterPostId');
const list = document.getElementById('list');
const statusBox = document.getElementById('status');

function setStatus(text, kind = 'info') {
    statusBox.textContent = text;
    statusBox.className = `status ${kind}`;
}

function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function currentFilter() {
    return filterPostId.value.trim();
}

function renderComments(comments) {
    list.innerHTML = '';

    if (!comments.length) {
        list.innerHTML = '<p class="empty">Комментариев нет.</p>';
        return;
    }

    for (const comment of comments) {
        const card = document.createElement('article');
        card.className = 'comment';
        card.innerHTML = `
            <div class="comment-head">
                <span class="author">${escapeHtml(comment.author || 'Anonymous')}</span>
                <span class="meta">пост #${escapeHtml(comment.post_id ?? '—')} · ${escapeHtml(comment.created_at)}</span>
            </div>
            <p class="comment-content">${escapeHtml(comment.content)}</p>
            <button class="danger" data-id="${comment.id}">Удалить</button>
        `;

        card.querySelector('button.danger').addEventListener('click', () => {
            deleteComment(comment.id);
        });

        list.appendChild(card);
    }
}

async function loadComments(postId) {
    const query =
        postId !== undefined && postId !== ''
            ? `?post_id=${encodeURIComponent(postId)}`
            : '';

    try {
        const response = await fetch(`/api/comments${query}`);
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            setStatus(`HTTP ${response.status}: ${data.error || 'ошибка'}`, 'error');
            return;
        }

        renderComments(data);
        setStatus(`HTTP ${response.status}: загружено комментариев — ${data.length}`, 'ok');
    } catch (err) {
        setStatus('Нет соединения с сервером', 'error');
    }
}

async function deleteComment(id) {
    try {
        const response = await fetch(`/api/comments/${id}`, { method: 'DELETE' });
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            setStatus(`HTTP ${response.status}: ${data.error || 'ошибка'}`, 'error');
            return;
        }

        setStatus(`HTTP ${response.status}: комментарий #${id} удалён`, 'ok');
        await loadComments(currentFilter());
    } catch (err) {
        setStatus('Нет соединения с сервером', 'error');
    }
}

addForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const body = {
        post_id: postIdInput.value === '' ? null : Number(postIdInput.value),
        author: authorInput.value,
        content: contentInput.value
    };

    try {
        const response = await fetch('/api/comments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            setStatus(`HTTP ${response.status}: ${data.error || 'ошибка'}`, 'error');
            return;
        }

        setStatus(`HTTP ${response.status}: комментарий #${data.id} добавлен`, 'ok');
        contentInput.value = '';
        await loadComments(currentFilter());
    } catch (err) {
        setStatus('Нет соединения с сервером', 'error');
    }
});

document.getElementById('filterBtn').addEventListener('click', () => {
    const value = currentFilter();

    if (value !== '' && !/^\d+$/.test(value)) {
        setStatus('ID поста должен быть числом', 'error');
        return;
    }

    loadComments(value);
});

document.getElementById('allBtn').addEventListener('click', () => {
    filterPostId.value = '';
    loadComments();
});

document.getElementById('reloadBtn').addEventListener('click', () => {
    loadComments(currentFilter());
});

loadComments();
