let articles = JSON.parse(localStorage.getItem("articles")) || [
    {
        id: 1,
        title: "First Article",
        content: "This is a sample article content to demonstrate the layout and structure."
    }
];

let isEditing = false;
let currentEditId = null;

document.addEventListener("DOMContentLoaded", () => {
    renderArticles();
});

function handleFormSubmit(event) {
    event.preventDefault();

    const titleInput = document.getElementById("articleTitle");
    const contentInput = document.getElementById("articleContent");
    const submitBtn = document.getElementById("submitBtn");

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) return;

    if (isEditing) {
        articles = articles.map(article => {
            if (article.id === currentEditId) {
                return { ...article, title, content };
            }
            return article;
        });

        isEditing = false;
        currentEditId = null;
        submitBtn.innerHTML = `<i class="bi bi-plus-circle me-1"></i> Add Article`;
        submitBtn.className = "btn btn-primary w-100 py-2 fw-semibold";
    } else {
        const newArticle = {
            id: Date.now(),
            title,
            content
        };
        articles.unshift(newArticle);
    }

    saveAndRender();

    document.getElementById("articleForm").reset();
}

function renderArticles() {
    const container = document.getElementById("articlesContainer");
    container.innerHTML = "";

    if (articles.length === 0) {
        container.innerHTML = `
            <div class="card border-0 shadow-sm p-4 text-center text-muted rounded-3">
                No articles found. Add your first article above!
            </div>
        `;
        return;
    }

    articles.forEach(article => {
        const card = document.createElement("div");
        card.className = "card article-item border-0 shadow-sm p-3 rounded-3 bg-white";

        card.innerHTML = `
            <div class="d-flex justify-content-between align-items-start mb-2">
                <h5 class="fw-bold text-dark m-0">${escapeHtml(article.title)}</h5>
                <div class="d-flex gap-2">
                    <button class="btn btn-danger btn-sm px-2 py-1" onclick="deleteArticle(${article.id})" title="Delete">
                        <i class="bi bi-trash-fill"></i>
                    </button>
                    <button class="btn btn-warning btn-sm px-2 py-1 text-dark" onclick="prepareEditArticle(${article.id})" title="Edit">
                        <i class="bi bi-pencil-fill"></i>
                    </button>
                </div>
            </div>
            <p class="text-muted small m-0">${escapeHtml(article.content)}</p>
        `;

        container.appendChild(card);
    });
}

function prepareEditArticle(id) {
    const article = articles.find(item => item.id === id);
    if (!article) return;

    document.getElementById("articleTitle").value = article.title;
    document.getElementById("articleContent").value = article.content;

    isEditing = true;
    currentEditId = id;

    const submitBtn = document.getElementById("submitBtn");
    submitBtn.innerHTML = `<i class="bi bi-check-circle me-1"></i> Update Article`;
    submitBtn.className = "btn btn-success w-100 py-2 fw-semibold";

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteArticle(id) {
    if (confirm("Are you sure you want to delete this article?")) {
        articles = articles.filter(article => article.id !== id);
        
        if (isEditing && currentEditId === id) {
            isEditing = false;
            currentEditId = null;
            document.getElementById("articleForm").reset();
            const submitBtn = document.getElementById("submitBtn");
            submitBtn.innerHTML = `<i class="bi bi-plus-circle me-1"></i> Add Article`;
            submitBtn.className = "btn btn-primary w-100 py-2 fw-semibold";
        }

        saveAndRender();
    }
}

function saveAndRender() {
    localStorage.setItem("articles", JSON.stringify(articles));
    renderArticles();
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}