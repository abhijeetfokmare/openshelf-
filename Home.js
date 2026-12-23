// Home.js
document.addEventListener("DOMContentLoaded", function () {
    const bookList = document.querySelector(".recent-section .book-list");

    function renderRecentBooks() {
        document.querySelectorAll(".dynamic-home-book").forEach(el => el.remove());

        const books = JSON.parse(localStorage.getItem("peakShelfBooks")) || [];

        books.slice(0, 3).reverse().forEach(function (book) {
            const isBorrowed = book.status === "Borrowed";
            const card = document.createElement("article");
            card.className = "book-card dynamic-home-book";

            card.innerHTML = `
                <div>
                    <div class="tags">
                        <span class="category">${book.category}</span>
                        <span class="status" style="color:${isBorrowed ? "#ff9f0a" : "#30d158"};">
                            ${book.status || "Available"}
                        </span>
                    </div>
                    <h3>${book.title}</h3>
                    <p class="author">${book.author}</p>
                </div>
                <div class="card-bottom">
                    <div class="owner">
                        <strong>${book.owner}</strong>
                        <span>${book.note || "Flexible pickup"}</span>
                    </div>
                    <button type="button" class="borrow-btn" ${isBorrowed ? "disabled style='opacity:0.5; cursor:not-allowed;'" : ""}>
                        ${isBorrowed ? "Borrowed" : "Borrow"}
                    </button>
                </div>
            `;

            const btn = card.querySelector(".borrow-btn");
            if (!isBorrowed) {
                btn.addEventListener("click", function () {
                    alert(
                        `Book: ${book.title}\n` +
                        `Owner: ${book.owner}\n` +
                        `Phone: ${book.phone}\n` +
                        `Pickup: ${book.note || "Flexible pickup"}`
                    );
                });
            }

            bookList.prepend(card);
        });
    }

    document.querySelectorAll(".book-card:not(.dynamic-home-book)").forEach(function (card) {
        const btn = card.querySelector(".borrow-btn");
        if (btn) {
            btn.addEventListener("click", function () {
                const title = card.querySelector("h3").textContent;
                const owner = card.querySelector(".owner strong").textContent;
                const note = card.querySelector(".owner span").textContent;
                alert(`Book: ${title}\nOwner: ${owner}\nPickup: ${note}\n\nVisit the Share page to upload a book with live contact info!`);
            });
        }
    });

    window.addEventListener("storage", function (e) {
        if (e.key === "peakShelfBooks") {
            renderRecentBooks();
        }
    });

    renderRecentBooks();
});
