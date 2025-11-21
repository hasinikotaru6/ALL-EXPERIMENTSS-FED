import { loadBooks, displayBooks } from './books.js';
import { addToCart, removeFromCart } from './cart.js';
import { updateCartUI } from './ui.js';

async function init() {
    const books = await loadBooks();
    const bookListContainer = document.getElementById('book-list');
    const cartContainer = document.getElementById('cart-items');
    const totalElement = document.getElementById('total-price');

    displayBooks(books, bookListContainer);
    updateCartUI(cartContainer, totalElement);

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const title = e.target.dataset.title;
            const book = books.find(b => b.title === title);
            if (book && book.availability === 'in stock') {
                addToCart(book);
                updateCartUI(cartContainer, totalElement);
            }
        } else if (e.target.classList.contains('remove')) {
            const title = e.target.dataset.title;
            removeFromCart(title);
            updateCartUI(cartContainer, totalElement);
        }
    });
}

init();