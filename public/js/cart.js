async function loadCart() {
    const res = await fetch(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${authToken}` }
    });

    const cart = await res.json();
    const container = document.getElementById("cartItems");

    if (!cart.length) {
        container.innerHTML = "Корзина пуста";
        return;
    }

    container.innerHTML = cart.map(item => `
        <div>
            ${item.product.icon} ${item.product.name}
            x${item.quantity}
            <button onclick="removeFromCart('${item.productId}')">❌</button>
        </div>
    `).join("");
}

async function addToCart(productId) {
    await fetch(`${API_URL}/cart`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify({ productId, quantity: 1 })
    });

    loadCart();
}

async function removeFromCart(productId) {
    await fetch(`${API_URL}/cart/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${authToken}` }
    });

    loadCart();
}
