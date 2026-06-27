let productData = localStorage.getItem("product");
let product = JSON.parse(productData);
let container = document.getElementById("product-detail");

container.innerHTML = `
    <div class="detail-card">
        <img src="${product.thumbnail}" alt="${product.title}">
        <div class="detail-info">
            <h2>${product.title}</h2>
            <p class="desc">${product.description}</p>
            <h3>Category: ${product.category}</h3>
            <h3>Brand: ${product.brand}</h3>
            <h3>Rating: ${product.rating} </h3>
            <h3>Stock: ${product.stock} left</h3>
            <h2 class="price">Price: ₹${Math.ceil(product.price * 95)}</h2>
            <button class="bt">Add to Cart</button>
        </div>
    </div>
`;