import { getCart, calculateTotal } from './cart.js';

export function updateCartUI(container, totalElement) {
    const cart = getCart();
    container.innerHTML = '';
    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty.</p>';
        totalElement.textContent = '0.00';
        return;
    }
    cart.forEach(book => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <span>${book.title} by ${book.author} - $${book.price}</span>
            <button class="remove" data-title="${book.title}">Remove</button>
        `;
        container.appendChild(itemDiv);
    });
    totalElement.textContent = calculateTotal().toFixed(2);
}