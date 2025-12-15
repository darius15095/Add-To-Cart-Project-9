let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartContainer = document.getElementById("cart-container");

function updateCart() {
    document.getElementById("count").innerHTML = cart.length;
}

function removeProduct(idx) {
    cart.splice(idx, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCart();
    displayCart();
}

function updateQuantity(idx, qty) {
    cart[idx].quantity += qty;

    if (cart[idx].quantity <= 0) {
        removeProduct(idx);
    } else {
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    }

    updateCart();
    displayCart();
}

function displayCart() {

    cartContainer.innerHTML = "";

    cart.forEach((product, idx) => {

        let subTotal = product.price * product.quantity;
        cartContainer.innerHTML += `<div class="row align-items-center my-4 bg-white rounded-4 shadow-sm py-3">

    <div class="col-2 text-center">
        <img src="${product.imageURL}" alt=""
             class="img-fluid rounded-3"
             style="max-height:70px; object-fit:contain;">
    </div>

    <div class="col-2">
        <div class="text-center">
            <h3 class="fs-6 fw-semibold mb-1">${product.name}</h3>
        </div>
    </div>

    <div class="col-2 text-center">
        <h4 class="fs-6 fw-semibold mb-0">$${product.price}</h4>
    </div>

    <div class="col-2">
        <div class="d-flex justify-content-center align-items-center">
            <button class="btn btn-light rounded-circle"
                    style="width:32px;height:32px;padding:0;display:flex;align-items:center;justify-content:center;line-height:1;"
                    onclick="updateQuantity(${idx}, -1)">
                <i class="fa-solid fa-minus"></i>
            </button>

            <h4 class="mx-3 fs-6 fw-semibold mb-0">
                ${product.quantity}
            </h4>

            <button class="btn btn-light rounded-circle"
                    style="width:32px;height:32px;padding:0;display:flex;align-items:center;justify-content:center;line-height:1;"
                    onclick="updateQuantity(${idx}, 1)">
                <i class="fa-solid fa-plus"></i>
            </button>
        </div>
    </div>

    <div class="col-2 text-center">
        <h3 class="text-success fs-6 fw-semibold mb-0">
            $${subTotal}
        </h3>
    </div>

    <div class="col-2">
        <div class="d-flex justify-content-center align-items-center">
            <button class="btn btn-outline-danger rounded-circle"
                    style="width:32px;height:32px;padding:0;display:flex;align-items:center;justify-content:center;line-height:1;"
                    onclick="removeProduct(${idx})">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>
    </div>

</div>

<hr class="my-4">
            `
    });
}

document.getElementById("clear").addEventListener("click", function () {
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
    displayCart();
}) -

    document.addEventListener("DOMContentLoaded", () => {
        updateCart();
        displayCart();
    })