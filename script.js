let posts = JSON.parse(localStorage.getItem("posts")) || [];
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
    localStorage.setItem("posts", JSON.stringify(posts));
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

// Handle form submission to validate inputs and create or update a post
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    // Show red error messages if either box is empty
    titleError.textContent = title === "" ? "Title is required." : "";
    contentError.textContent = content === "" ? "Content is required." : "";
    if (title === "" || content === "") return;

    if (editId) {
        // Update the existing post
        const post = posts.find((p) => p.id === editId);
        post.title = title;
        post.content = content;
        editId = null;
        submitBtn.textContent = "Publish Post";
        cancelBtn.classList.add("hidden");
    } else {
        // Add a brand-new post to the top of the list
        posts.unshift({ id: Date.now().toString(), title: title, content: content });
    }

    form.reset();
    showPosts();
});

// Load a post's title and content into the form so the user can edit it
function editPost(id) {
    const post = posts.find((p) => p.id === id);
    editId = id;
    titleInput.value = post.title;
    contentInput.value = post.content;
    submitBtn.textContent = "Update Post";
    cancelBtn.classList.remove("hidden");
}

// Remove a post from the list by its ID and refresh the screen
function deletePost(id) {
    posts = posts.filter((p) => p.id !== id);
    showPosts();
}

// Exit edit mode, clear the form, and hide the Cancel button
cancelBtn.addEventListener("click", function () {
    editId = null;
    form.reset();
    submitBtn.textContent = "Publish Post";
    cancelBtn.classList.add("hidden");
});

// Display any saved posts as soon as the page loads
showPosts();