// Sample products
const products = [
  { id: 1, name: "Smart Watch", price: 2999, img: "https://picsum.photos/300?1", desc: "Premium smart watch." },
  { id: 2, name: "Wireless Earbuds", price: 1499, img: "https://picsum.photos/300?2", desc: "High quality earbuds." },
  { id: 3, name: "Backpack", price: 999, img: "https://picsum.photos/300?3", desc: "Waterproof stylish backpack." }
];

// Load products on Product Page
if (document.getElementById("product-list")) {
  const list = document.getElementById("product-list");
  products.forEach(p => {
    list.innerHTML += `
      <div class="product-card" onclick="openDetails(${p.id})">
        <img src="${p.img}" />
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
      </div>`;
  });
}

// Load products on Home Page (limited)
if (document.getElementById("home-products")) {
  const home = document.getElementById("home-products");
  products.slice(0, 2).forEach(p => {
    home.innerHTML += `
      <div class="product-card" onclick="openDetails(${p.id})">
        <img src="${p.img}" />
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
      </div>`;
  });
}

// open product details
function openDetails(id) {
  localStorage.setItem("productId", id);
  window.location = "product-details.html";
}

// load product details
if (window.location.pathname.includes("product-details.html")) {
  let id = localStorage.getItem("productId");
  let p = products.find(x => x.id == id);

  document.getElementById("product-img").src = p.img;
  document.getElementById("product-title").innerText = p.name;
  document.getElementById("product-price").innerText = "₹" + p.price;
  document.getElementById("product-desc").innerText = p.desc;

  document.getElementById("add-to-cart").onclick = () => addToCart(p);
}

// cart logic
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to Cart");
}

if (document.getElementById("cart-items")) {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  let container = document.getElementById("cart-items");

  cart.forEach(c => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${c.img}">
        <h3>${c.name}</h3>
        <p>₹${c.price}</p>
      </div>`;
  });

  document.getElementById("total-amount").innerText =
    "Total: ₹" + cart.reduce((a, b) => a + b.price, 0);
}
//test
