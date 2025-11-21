let cart = [];

export function addToCart(book) {
    cart.push(book);
}

export function removeFromCart(title) {
    const index = cart.findIndex(item => item.title === title);
    if (index > -1) {
        cart.splice(index, 1);
    }
}

export function getCart() {
    return cart;
}

export function calculateTotal() {
    return cart.reduce((total, book) => total + book.price, 0);
}