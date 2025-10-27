let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = null;
const productList = document.getElementById("productList");
const productModal = document.getElementById("productModal");
const addProductBtn = document.getElementById("addProductBtn");
const saveProductBtn = document.getElementById("saveProductBtn");
const searchInput = document.getElementById("searchInput");
const closeModalBtn = document.getElementById("closeModalBtn");

// بستن مودال
closeModalBtn.addEventListener("click", () => {
  productModal.classList.remove("active");
});
function renderProducts(filter = "") {
  productList.innerHTML = "";
  const filtered = products.filter((p) => p.name.includes(filter));
  filtered.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product-card enter";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>قیمت: ${product.price} افغانی</p>
      <p>موجودی: ${product.stock}</p>
      <button class="edit-btn" onclick="editProduct(${index})">ویرایش</button>
      <button class="delete-btn" onclick="deleteProduct(${index}, this.parentElement)">حذف</button>
    `;
    productList.appendChild(card);
  });
  updateChart();
}
function openModal() {
  productModal.classList.add("active");
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productStock").value = "";
  document.getElementById("productImage").value = "";
}
function closeModal() {
  productModal.classList.remove("active");
  editIndex = null;
}
addProductBtn.addEventListener("click", openModal);
saveProductBtn.addEventListener("click", () => {
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;
  const stock = document.getElementById("productStock").value;
  const image =
    document.getElementById("productImage").value ||
    "https://via.placeholder.com/110";
  if (editIndex !== null) {
    products[editIndex] = { name, price, stock, image };
  } else {
    products.push({ name, price, stock, image });
  }
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts(searchInput.value);
  closeModal();
});
function editProduct(index) {
  editIndex = index;
  const product = products[index];
  document.getElementById("productName").value = product.name;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productStock").value = product.stock;
  document.getElementById("productImage").value = product.image;
  productModal.classList.add("active");
  }
function deleteProduct(index, card) {
  if (confirm("آیا مطمئن هستید؟")) {
    card.classList.add("exit");
    setTimeout(() => {
      products.splice(index, 1);
      localStorage.setItem("products", JSON.stringify(products));
      renderProducts(searchInput.value);
    }, 500);
  }
}
searchInput.addEventListener("input", () => {
  renderProducts(searchInput.value);
});
const ctx = document.getElementById("inventoryChart").getContext("2d");
let chart;
function updateChart() {
  const labels = products.map((p) => p.name);
  const data = products.map((p) => p.stock);
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{ label: "موجودی محصولات", data, backgroundColor: "#00796b" }],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } },
    },
  });
}
renderProducts();
