let products = [
    {
        id: 1,
        name: "Wall Clock",
        desc: "time-displaying devices that are mounted on a wall.",
        price: 48,
        imageURL: "https://html.designingmedia.com/claudia/Layout-01-Interior/assets/images/product-img2.png"
    },
    {
        id: 2,
        name: "Handcrafted Vase",
        desc: "Vase for keeping flowers and best for decoration.",
        price: 38,
        imageURL: "https://html.designingmedia.com/claudia/Layout-01-Interior/assets/images/product-img1.png"
    },
    {
        id: 3,
        name: "Crystal Chandelier",
        desc: "Chandelier to decorate home by keeping bulp in it.",
        price: 78,
        imageURL: "https://html.designingmedia.com/claudia/Layout-01-Interior/assets/images/product-img4.png"
    },
    {
        id: 4,
        name: "Heritage Picture Frame",
        desc: "Picture Frame to decorate home in creative ideas.",
        price: 68,
        imageURL: "https://html.designingmedia.com/claudia/Layout-01-Interior/assets/images/product-img5.png"
    },
    {
        id: 5,
        name: "Elegance Candle Holders",
        desc: "Multiple Candle Holder and best for decoration.",
        price: 58,
        imageURL: "https://html.designingmedia.com/claudia/Layout-01-Interior/assets/images/product-img3.png"
    },

]

let cartCount = document.getElementById("count");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productRow = document.getElementById("productRow");

function addToCart(productID) {
    const product = products.find((pro) => {
        return pro.id === productID;
    })

    product.quantity = 1;

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    cartCount.innerHTML = cart.length;
}

products.forEach((pro, idx) => {
    productRow.innerHTML += `<div class="col-xl-3 col-md-4 col-sm-6">
                        <div class="card">
                            <div class="img">
                                <img src="${pro.imageURL}" class="card-i mg-top img-fluid" alt="..." width="80%">
                            </div>
                            <div class="card-body">
                                <h5 class="card-title">${pro.name}</h5>
                                <p class="card-text">${pro.desc}</p>
                                <h4 class="mb-3">$${pro.price}</h4>
                                <button class="btn btn-primary" onclick="addToCart(${pro.id})">
                                    <i class="fa-solid fa-bag-shopping"></i>
                                    Add To Cart 
                                </button>
                            </div>
                        </div>
                    </div>
                    `
})

updateCartCount();