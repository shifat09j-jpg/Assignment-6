
console.log("JS Connected");

// Cart array
let cart = [];

// Load categories
loadCategories();

// ========== LOAD CATEGORIES ==========
function loadCategories() {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then(res => res.json())
    .then(data => {
      showCategories(data.categories);
      // Load first category by default
      loadPlants(data.categories[0].id);
    })
    .catch(err => console.log("Error:", err));
}

// ========== SHOW CATEGORIES ==========
function showCategories(categories) {
  const container = document.getElementById("categories");
  container.innerHTML = "";

  categories.forEach(item => {
    const btn = document.createElement("button");
    btn.className = "btn btn-sm btn-outline w-full";
    btn.innerText = item.category;
    btn.onclick = () => loadPlants(item.id);
    container.appendChild(btn);
  });
}

// ========== LOAD PLANTS ==========
function loadPlants(id) {
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then(res => res.json())
    .then(data => {
      showPlants(data.data || data.plants);
    })
    .catch(err => console.log("Error:", err));
}

// ========== SHOW PLANTS ==========
function showPlants(plants) {
  const container = document.getElementById("plants");
  container.innerHTML = "";

  if (!plants) return;

  plants.forEach(item => {
    const div = document.createElement("div");
    div.className = "card bg-white shadow p-3";

    div.innerHTML = `
      <img src="${item.image}" class="h-40 w-full object-cover rounded" />
      <h3 class="font-bold mt-2">${item.name}</h3>
      <p class="text-sm text-gray-600">${item.category}</p>
      <p class="font-semibold mt-1">Price: $${item.price}</p>
      <button class="btn btn-success btn-sm mt-2">Add to Cart</button>
    `;

    // Add to Cart button
    div.querySelector("button").addEventListener("click", () => {
      cart.push(item);
      alert(`${item.name} added to cart. Total items: ${cart.length}`);
      console.log("Cart:", cart);
    });

    container.appendChild(div);
  });
}

// ========== FORM SUBMIT ==========
document.getElementById("treeForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const number = document.getElementById("number").value;
  const message = document.getElementById("formMessage");

  message.innerText = `Thank you ${name}! Your request to plant ${number} tree(s) has been received.`;
  this.reset();
});
