// Initialize an empty cart
let cart = [];

// Function to add an item to the cart
function addToCart(item) {
    cart.push(item);
    console.log(cart);
    updateCartCount();
}

// Function to update the cart count displayed in the navbar
function updateCartCount() {
    document.getElementById('cart-count').innerText = cart.length;
}

// Function to display cart items (this could be extended to show a modal or another page)
function displayCartItems() {
    let cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = ''; // Clear previous items

    cart.forEach((item, index) => {
        let itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerText = `${index + 1}. ${item.name} - $${item.price}`;
        cartItemsContainer.appendChild(itemElement);
    });
}

// Example items
const items = [
    // Dresses
    { id: 1, name: 'Red Dress', price: 49.99 },
    { id: 2, name: 'Blue Dress', price: 39.99 },
    { id: 3, name: 'Green Dress', price: 59.99 },
    { id: 4, name: 'Purple Dress', price: 45.99 },
    { id: 5, name: 'Yellow Dress', price: 35.99 },
    { id: 6, name: 'Aqua Dress', price: 55.99 },

    // Makeup
    { id: 7, name: 'Lipstick', price: 19.99 },
    { id: 8, name: 'Foundation', price: 29.99 },
    { id: 9, name: 'Eyeliner', price: 15.99 },
    { id: 10, name: 'Blush', price: 25.99 },
    { id: 11, name: 'Mascara', price: 22.99 },
    { id: 12, name: 'Eye Shadow', price: 18.99 },

    // Slippers
    { id: 13, name: 'Comfy Slippers', price: 29.99 },
    { id: 14, name: 'Fluffy Slippers', price: 25.99 },
    { id: 15, name: 'Casual Slippers', price: 19.99 },
    { id: 16, name: 'Beach Slippers', price: 22.99 },
    { id: 17, name: 'House Slippers', price: 20.99 },
    { id: 18, name: 'Fuzzy Slippers', price: 24.99 }
];

// Event listeners for adding items to the cart
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('add-dress1')) {
        document.getElementById('add-dress1').addEventListener('click', () => addToCart(items[0]));
    }
    if (document.getElementById('add-dress2')) {
        document.getElementById('add-dress2').addEventListener('click', () => addToCart(items[1]));
    }
    if (document.getElementById('add-dress3')) {
        document.getElementById('add-dress3').addEventListener('click', () => addToCart(items[2]));
    }
    if (document.getElementById('add-dress4')) {
        document.getElementById('add-dress4').addEventListener('click', () => addToCart(items[3]));
    }
    if (document.getElementById('add-dress5')) {
        document.getElementById('add-dress5').addEventListener('click', () => addToCart(items[4]));
    }
    if (document.getElementById('add-dress6')) {
        document.getElementById('add-dress6').addEventListener('click', () => addToCart(items[5]));
    }
    if (document.getElementById('add-lipstick1')) {
        document.getElementById('add-lipstick1').addEventListener('click', () => addToCart(items[6]));
    }
    if (document.getElementById('add-foundation')) {
        document.getElementById('add-foundation').addEventListener('click', () => addToCart(items[7]));
    }
    if (document.getElementById('add-eyeliner')) {
        document.getElementById('add-eyeliner').addEventListener('click', () => addToCart(items[8]));
    }
    if (document.getElementById('add-blush')) {
        document.getElementById('add-blush').addEventListener('click', () => addToCart(items[9]));
    }
    if (document.getElementById('add-mascara')) {
        document.getElementById('add-mascara').addEventListener('click', () => addToCart(items[10]));
    }
    if (document.getElementById('add-eye-shadow')) {
        document.getElementById('add-eye-shadow').addEventListener('click', () => addToCart(items[11]));
    }
    if (document.getElementById('add-slippers1')) {
        document.getElementById('add-slippers1').addEventListener('click', () => addToCart(items[12]));
    }
    if (document.getElementById('add-slippers2')) {
        document.getElementById('add-slippers2').addEventListener('click', () => addToCart(items[13]));
    }
    if (document.getElementById('add-slippers3')) {
        document.getElementById('add-slippers3').addEventListener('click', () => addToCart(items[14]));
    }
    if (document.getElementById('add-slippers4')) {
        document.getElementById('add-slippers4').addEventListener('click', () => addToCart(items[15]));
    }
    if (document.getElementById('add-slippers5')) {
        document.getElementById('add-slippers5').addEventListener('click', () => addToCart(items[16]));
    }
    if (document.getElementById('add-slippers6')) {
        document.getElementById('add-slippers6').addEventListener('click', () => addToCart(items[17]));
    }

    // Display cart items when clicking the cart icon
    if (document.getElementById('cart-icon')) {
        document.getElementById('cart-icon').addEventListener('click', displayCartItems);
    }
});
