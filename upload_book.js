// upload_book.js
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("upload-form");
    const bookList = document.querySelector(".uploaded-section .book-list");
    const emptyBox = document.querySelector(".empty-box");

    let books = JSON.parse(localStorage.getItem("peakShelfBooks")) || [];

    function saveBooks() {
        localStorage.setItem("peakShelfBooks", JSON.stringify(books));
    }

    function clearErrors() {
        document.querySelectorAll(".error-msg").forEach(el => el.textContent = "");
    }

    function displayBooks() {
        bookList.innerHTML = "";

        if (books.length === 0) {
            emptyBox.style.display = "block";
            return;
        }

        emptyBox.style.display = "none";

        books.forEach(function (book, index) {
            const card = document.createElement("article");
            card.className = "book-card";

            const isBorrowed = book.status === "Borrowed";

            card.innerHTML = `
                <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                        <span class="tag" style="margin-bottom:0;">${book.category}</span>
                        <span style="font-size:12px; font-weight:bold; color:${isBorrowed ? "#ff9f0a" : "#30d158"};">
                            ${book.status || "Available"}
                        </span>
                    </div>
                    <h3 style="font-size:20px; color:#fff; margin-bottom:4px;">${book.title}</h3>
                    <p style="color:#d1d1d6; font-size:14px; margin-bottom:12px;">by ${book.author}</p>
                    <p style="color:#a1a1a6; font-size:13px;"><strong>Owner:</strong> ${book.owner}</p>
                    <p style="color:#a1a1a6; font-size:13px;"><strong>Phone:</strong> ${book.phone}</p>
                    <p style="color:#a1a1a6; font-size:13px;"><strong>Pickup:</strong> ${book.note || "Flexible pickup"}</p>
                </div>
                <div style="display:flex; gap:10px; margin-top:14px;">
                    <button type="button" class="toggle-btn" style="flex:1; padding:8px; border-radius:10px; border:1px solid rgba(255,255,255,0.25); background:rgba(255,255,255,0.12); color:#fff; font-weight:bold; cursor:pointer;">
                        Mark ${isBorrowed ? "Available" : "Borrowed"}
                    </button>
                    <button type="button" class="delete-btn" style="padding:8px 12px; border-radius:10px; border:1px solid #e10600; background:#e10600; color:#fff; font-weight:bold; cursor:pointer;">
                        Remove
                    </button>
                </div>
            `;

            card.querySelector(".toggle-btn").addEventListener("click", function () {
                books[index].status = isBorrowed ? "Available" : "Borrowed";
                saveBooks();
                displayBooks();
            });

            card.querySelector(".delete-btn").addEventListener("click", function () {
                if (confirm(`Remove "${book.title}" from PeakShelf?`)) {
                    books.splice(index, 1);
                    saveBooks();
                    displayBooks();
                }
            });

            bookList.appendChild(card);
        });
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        clearErrors();

        const title = document.getElementById("book-name").value.trim();
        const author = document.getElementById("author-name").value.trim();
        const category = document.getElementById("category").value;
        const owner = document.getElementById("owner-name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const note = document.getElementById("pickup-note").value.trim();

        let isValid = true;

        if (!title) {
            document.getElementById("err-title").textContent = "Book title is required.";
            isValid = false;
        }
        if (!author) {
            document.getElementById("err-author").textContent = "Author name is required.";
            isValid = false;
        }
        if (!owner) {
            document.getElementById("err-owner").textContent = "Your name is required.";
            isValid = false;
        }
        const digitsOnly = phone.replace(/\D/g, "");
        if (digitsOnly.length < 10) {
            document.getElementById("err-phone").textContent = "Enter a valid 10-digit phone number.";
            isValid = false;
        }

        if (!isValid) return;

        const newBook = {
            id: Date.now(),
            title: title,
            author: author,
            category: category,
            owner: owner,
            phone: phone,
            note: note || "Flexible pickup",
            status: "Available"
        };

        books.unshift(newBook);
        saveBooks();

        form.reset();
        displayBooks();
        alert(`"${title}" is now live on Home and Browse pages!`);
    });

    displayBooks();
});
