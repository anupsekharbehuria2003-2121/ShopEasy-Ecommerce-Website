// Product Data
const products = [
  { id: 1, name: "Men T-Shirt", category: "Men", price: 799, image: "https://via.placeholder.com/300x200" },
  { id: 2, name: "Women Dress", category: "Women", price: 1299, image: "https://via.placeholder.com/300x200" },
  { id: 3, name: "Headphones", category: "Electronics", price: 1999, image: "https://via.placeholder.com/300x200" },
  { id: 4, name: "Men Shoes", category: "Men", price: 2499, image: "https://via.placeholder.com/300x200" },
  { id: 5, name: "Women Handbag", category: "Women", price: 1599, image: "https://via.placeholder.com/300x200" }
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("search");

// Wishlist Elements
const wishlistPage = document.getElementById("wishlistPage");
const wishlistList = document.getElementById("wishlistList");
const showWishlistBtn = document.getElementById("showWishlistBtn");

// Modal Elements
const modal = document.getElementById("productModal");
const modalImg = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalPrice = document.getElementById("modalPrice");
const modalCategory = document.getElementById("modalCategory");
const modalClose = document.querySelector(".close");
const modalWishlistBtn = document.getElementById("modalWishlistBtn");

// Dark Mode
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.onclick = () => {
  document.body.classList.toggle("dark-mode");
};

// Display Products
function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" onclick='showModal(${JSON.stringify(product)})'>
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToWishlist('${product.name}')">❤️ Add to Wishlist</button>
      <button onclick='showModal(${JSON.stringify(product)})'>👁️ View Details</button>
    `;
    productList.appendChild(card);
  });
}

// Filter Category
function filterCategory(category) {
  if (category === "All") displayProducts(products);
  else displayProducts(products.filter(p => p.category === category));
}

// Search Products
searchInput.addEventListener("input", () => {
  displayProducts(products.filter(p =>
    p.name.toLowerCase().includes(searchInput.value.toLowerCase())
  ));
});

// Wishlist Functions
function addToWishlist(productName) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  if (!wishlist.includes(productName)) {
    wishlist.push(productName);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(productName + " added to wishlist!");
  } else {
    alert("Already in wishlist!");
  }
}

showWishlistBtn.onclick = showWishlist;

function showWishlist() {
  wishlistPage.style.display = "block";
  productList.style.display = "none";
  renderWishlist();
}

function hideWishlist() {
  wishlistPage.style.display = "none";
  productList.style.display = "grid";
}

function renderWishlist() {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlistList.innerHTML = "";
  if (wishlist.length === 0) {
    wishlistList.innerHTML = "<p>No items in wishlist.</p>";
    return;
  }
  wishlist.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${item}</h3>`;
    wishlistList.appendChild(div);
  });
}

// Modal Functions
function showModal(product) {
  modal.style.display = "block";
  modalImg.src = product.image;
  modalName.textContent = product.name;
  modalPrice.textContent = `₹${product.price}`;
  modalCategory.textContent = `Category: ${product.category}`;
  modalWishlistBtn.onclick = () => addToWishlist(product.name);
}

modalClose.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; }

// Initial Render
displayProducts(products);
