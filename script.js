let url = "https://dummyjson.com/products?limit=500";

fetch(url)
.then((res) => {
    return res.json();
})
.then((data) => {
    let products = data.products;
    let container = document.getElementById("product-container");

    products.map((el) => {
        let card = document.createElement("div");
        card.className = "card";
        
        card.innerHTML = `
            <img src=${el.thumbnail} alt="${el.title}">
            <h3>${el.title}</h3>
            <p>${el.description}</p>
            <div class="btn">
                <h4>Price: ₹${Math.ceil(el.price * 95)}</h4>
                <button class="bt">Add to Cart</button>
            </div>
        `;

        card.onclick = () => {
            localStorage.setItem("product", JSON.stringify(el));
            window.location.href = "product.html";
        }

        container.append(card);
    });
})
.catch((err) => {
    console.log("Error:", err);
});