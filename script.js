const productGrid =
    document.getElementById("productGrid");

const cartCount =
    document.getElementById("cartCount");

let cart = [];

/* DISPLAY PRODUCTS */

function displayProducts() {

    productGrid.innerHTML = "";

    products.forEach(product => {

        const card =
            document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div class="product-card-content">

                <h3>
                    ${product.name}
                </h3>

                <p>
                    ${product.description}
                </p>

                <div class="price">
                    ${product.price}
                </div>

                <button
                    class="add-cart-btn"
                    onclick="addToCart(${product.id})">

                    Add To Cart

                </button>

            </div>
        `;

        productGrid.appendChild(card);
    });
}

/* ADD TO CART */

function addToCart(id) {

    const product =
        products.find(item => item.id === id);

    cart.push(product);

    cartCount.textContent =
        cart.length;
}

/* INITIAL LOAD */

displayProducts();