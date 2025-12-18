const products = [
    
    { id:2, name:"Laptop Gamer", price:13999, img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
    { id:3, name:"Smartwatch Pro", price:4999, img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30" },
   
    { id:5, name:"Teclado Mecánico", price:1999, img:"https://images.unsplash.com/photo-1618384887929-16ec33fab9ef" },
    { id:6, name:"Monitor 144Hz", price:8999, img:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const grid = document.getElementById("productsGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const subtotalEl = document.getElementById("subtotal");
const taxEl = document.getElementById("tax");
const totalEl = document.getElementById("total");
const summary = document.getElementById("summary");
const modal = document.getElementById("modal");
const modalTotal = document.getElementById("modalTotal");

function renderProducts() {
    products.forEach(p => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <img src="${p.img}">
            <div class="card-body">
                <h3>${p.name}</h3>
                <p class="price">$${p.price}</p>
                <button onclick="addToCart(${p.id})">Añadir</button>
            </div>`;
        grid.appendChild(div);
    });
}

function addToCart(id) {
    const item = cart.find(i => i.id === id);
    item ? item.qty++ : cart.push({id, qty:1});
    save();
}

function renderCart() {
    if(cart.length === 0){
        cartItems.innerHTML = `<p class="empty">Carrito vacío</p>`;
        summary.style.display = "none";
        return;
    }

    cartItems.innerHTML = "";
    summary.style.display = "block";

    let subtotal = 0;

    cart.forEach(c => {
        const p = products.find(p => p.id === c.id);
        subtotal += p.price * c.qty;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${p.name} x${c.qty}</span>
                <span>$${p.price * c.qty}</span>
            </div>`;
    });

    const tax = subtotal * 0.16;
    const total = subtotal + tax + 50;

    subtotalEl.textContent = `$${subtotal}`;
    taxEl.textContent = `$${tax.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;
    cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0);
}

function save(){
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

document.getElementById("checkout").onclick = () => {
    modal.style.display = "flex";
    modalTotal.textContent = totalEl.textContent;
    cart = [];
    save();
};

document.getElementById("clear").onclick = () => {
    cart = [];
    save();
};

function closeModal(){
    modal.style.display = "none";
}

renderProducts();
renderCart();
