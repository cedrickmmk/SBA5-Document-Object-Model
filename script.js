let posts = [];
let editId = null;

// Grab HTML elements so JavaScript can read and update them

const form = document.querySelector("#post-form");
const titleInput = document.querySelector("#post-title");
const contentInput = document.querySelector("#post-content");
const titleError = document.querySelector("#title-error");
const contentError = document.querySelector("#content-error");
const submitBtn = document.querySelector("#submit-btn");
const cancelBtn = document.querySelector("#cancel-edit-btn");
const container = document.querySelector("#posts-container");



function showPosts() {
    
    container.innerHTML = "";

    for (let i = 0; i < posts.length; i++) {
        const post = posts[i];
        const card = document.createElement("article");
        card.className = "post-card";
        card.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button onclick="editPost('${post.id}')">Edit</button>
            <button class="delete-btn" onclick="deletePost('${post.id}')">Delete</button>
            `;
        container.appendChild(card);
    }
}

