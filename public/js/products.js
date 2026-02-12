async function loadProducts(category = null) {
    let url = `${API_URL}/products`;
    if (category) url += `?category=${category}`;

    const res = await fetch(url);
    const products = await res.json();

    const grid = document.getElementById("productsGrid");
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="product-image">${p.icon}</div>
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <div class="product-price">${p.price} ₸</div>
            <button onclick="addToCart('${p._id}')">В корзину</button>
        </div>
    `).join("");
}
