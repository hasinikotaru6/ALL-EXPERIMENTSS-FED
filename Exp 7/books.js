export async function loadBooks() {
    const response = await fetch('books.json');
    return await response.json();
}

export function displayBooks(books, container) {
    container.innerHTML = '';
    books.forEach(book => {
        const bookDiv = document.createElement('div');
        bookDiv.className = 'book-item';
        bookDiv.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Price: $${book.price}</p>
            <p>Availability: ${book.availability}</p>
            <button class="add-to-cart" data-title="${book.title}" ${book.availability === 'out of stock' ? 'disabled' : ''}>Add to Cart</button>
        `;
        container.appendChild(bookDiv);
    });
}