// Browse_Books.js
document.addEventListener("DOMContentLoaded", function () {
    const bookList = document.querySelector(".book-list");
    const search = document.getElementById("book-search");
    const filters = document.querySelectorAll(".filter-btn");
    const emptyBox = document.querySelector(".empty-box");

    let selectedFilter = "All";

    function renderUploadedBooks() {
        document.querySelectorAll(".dynamic-book").forEach(el => el.remove());

        const books = JSON.parse(localStorage.getItem("peakShelfBooks")) || [];

        books.forEach(function (book) {
            const isBorrowed = book.status === "Borrowed";
            const card = document.createElement("article");
            card.className = "book-card dynamic-book";

            card.innerHTML = `
                <div class="card-top">
                    <div class="card-badges">
                        <span class="tag">${book.category}</span>
                        <span class="status-tag" style="${isBorrowed ? "background:rgba(255,159,10,0.15); border-color:rgba(255,159,10,0.35); color:#ff9f0a;" : ""}">
                            ${book.status || "Available"}
                        </span>
                    </div>
                    <h3>${book.title}</h3>
                    <p class="author">${book.author}</p>
                </div>

                <div class="card-bottom">
                    <div class="lender-info">
                        <strong>${book.owner}</strong>
                        <span>${book.note || "Flexible pickup"}</span>
                    </div>
                    <button type="button" class="borrow-btn" ${isBorrowed ? "disabled style='opacity:0.5; cursor:not-allowed;'" : ""}>
                        ${isBorrowed ? "Borrowed" : "Borrow"}
                    </button>
                </div>
            `;

            const borrowBtn = card.querySelector(".borrow-btn");
            if (!isBorrowed) {
                borrowBtn.addEventListener("click", function () {
                    alert(
                        `Book: ${book.title}\n` +
                        `Owner: ${book.owner}\n` +
                        `Phone: ${book.phone}\n` +
                        `Pickup: ${book.note || "Flexible pickup"}\n\n` +
                        `Contact the owner directly to arrange pickup!`
                    );
                });
            }

            bookList.prepend(card);
        });
    }

    document.querySelectorAll(".book-card:not(.dynamic-book)").forEach(function (card) {
        const btn = card.querySelector(".borrow-btn");
        if (btn) {
            btn.addEventListener("click", function () {
                const title = card.querySelector("h3").textContent;
                const owner = card.querySelector(".lender-info strong").textContent;
                const note = card.querySelector(".lender-info span").textContent;
                alert(`Book: ${title}\nOwner: ${owner}\nPickup: ${note}\n\nDemo listing — upload your own book on the Share page to test live phone details!`);
            });
        }
    });

    function filterBooks() {
        const text = search ? search.value.toLowerCase().trim() : "";
        const allBooks = document.querySelectorAll(".book-card");
        let count = 0;

        allBooks.forEach(function (book) {
            const bookText = book.innerText.toLowerCase();
            const category = book.querySelector(".tag").innerText.trim();
            const status = book.querySelector(".status-tag").innerText.trim();

            const searchMatch = bookText.includes(text);
            const filterMatch =
                selectedFilter === "All" ||
                (selectedFilter === "Available Only" && status.toLowerCase() === "available") ||
                category.toLowerCase() === selectedFilter.toLowerCase();

            if (searchMatch && filterMatch) {
                book.style.display = "flex";
                count++;
            } else {
                book.style.display = "none";
            }
        });

        if (emptyBox) {
            emptyBox.style.display = count === 0 ? "block" : "none";
        }
    }

    if (search) {
        search.addEventListener("input", filterBooks);
    }

    filters.forEach(function (button) {
        button.addEventListener("click", function () {
            filters.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            selectedFilter = button.innerText.trim();
            filterBooks();
        });
    });

    window.addEventListener("storage", function (e) {
        if (e.key === "peakShelfBooks") {
            renderUploadedBooks();
            filterBooks();
        }
    });

    renderUploadedBooks();
    filterBooks();
});
