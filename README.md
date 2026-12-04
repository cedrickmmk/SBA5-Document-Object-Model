# The Document Object Model(SBA 5)

A client side interactive personal blog application built with semantic HTML5, CSS3, and vanilla JavaScript. Users can create, read, edit, and delete blog posts with real-time form validation and automatic browser persistence using `localStorage`.

## [Live Demo](https://cedrickmmk.github.io/SBA5-Document-Object-Model/)

## Features
* **Create Posts:** Add new blog entries with a title, body content, and automatic timestamp.
* **Edit & Update Posts:** Load any existing post back into the form to update its title or content, or cancel editing at any time.
* **Delete Posts:** Remove unwanted blog posts from both the page and saved storage.
* **Form Validation:** Prevents empty submissions and displays accessible, clear error messages (`aria-live="polite"`) when required fields are missing.
* **Persistent Storage:** Automatically saves all posts to `localStorage` as JSON so entries remain available after refreshing or closing the browser.

## Technologies Used
* **HTML5** (Semantic layout & ARIA accessibility attributes)
* **CSS3** (Responsive styling & dark/clean UI states)
* **JavaScript (ES6+)** (DOM Manipulation, Event Delegation, Array Methods, & Web Storage API)

## How to Run
1. Clone or download this repository to your local machine.
2. Open the `SBA5` project folder in VS Code.
3. Open `index.html` in your browser (or launch with the **Live Server** extension).

---
## Takeaways & Code Refactoring 

### Simplifying `if / else` Statements with the Ternary Operator 
During this project, I learned how to refactor multi-line `if / else` blocks into a concise, single-line expression using JavaScript's **ternary operator** (`condition ? valueIfTrue : valueIfFalse`) combined with arrow functions. This reduced repetitive lines of code and made UI state toggles much cleaner to read. 

**Before (`if / else` block):**
```javascript 
let buttonLabel;
if (editingPostId) {
  buttonLabel = "Update Post";
} else {
  buttonLabel = "Publish Post";
} submitBtn.textContent = buttonLabel;
```

**After (Single-line ternary expression):**
```javascript 
submitBtn.textContent = editingPostId ? "Update Post" : "Publish Post";
```
## Reflection Questions

### 1. How did you structure your data and manage application state in JavaScript?
I stored all blog posts in a single JavaScript array of objects (`posts`), where each post object contains a unique `id` (generated with `Date.now()`), `title`, `content`, and `timestamp`. I also used an `editingPostId` state variable (defaulting to `null`) to track whether the form is currently creating a new post or updating an existing one. Whenever the `posts` array changes, a central `saveAndRender()` helper saves the updated array to `localStorage` and re-renders the DOM so the screen always matches the underlying data.

### 2. How did you implement form validation and ensure a user-friendly experience?
I added the `novalidate` attribute to the `<form>` element so JavaScript could control validation feedback instead of relying on inconsistent browser popups. On submission (and while typing), the script trims whitespace with `.trim()` and checks whether the title or content fields are empty. If a field is invalid, it displays a specific message inside the corresponding `<span class="error-message" aria-live="polite">` element and focuses the invalid input so the user knows immediately what needs to be fixed.

### 3. How did you handle editing and deleting specific posts dynamically?
Rather than attaching separate event listeners to every button inside every post card, I used **event delegation** on the parent `#posts-container` element. Each post card stores its unique `id` in a `data-id` attribute. When a user clicks an **Edit** or **Delete** button, the listener reads `dataset.id` from the parent card: deleting filters that ID out of the `posts` array, while editing populates the form inputs with that post's text, switches the submit button label to "Update Post," and reveals the "Cancel Edit" button.

### 4. What challenges did you face with `localStorage` persistence and how did you solve them?
Because `localStorage` only stores data as strings, saving an array of post objects directly would convert it into `"[object Object]"`. I solved this by using `JSON.stringify(posts)` before calling `localStorage.setItem()` and `JSON.parse()` when loading data back on page load. I also added a fallback (`|| []`) when reading from `localStorage` so the app initializes cleanly with an empty array on a user's first visit without throwing `null` errors.

## Author

**Cedrick Mbuyamba**
