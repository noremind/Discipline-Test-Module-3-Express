const API = "http://localhost:3000";

// EVENTS
async function loadEvents() {
  const res = await fetch(`${API}/events`);
  const events = await res.json();

  const container = document.getElementById("events");
  container.innerHTML = "";

  events.forEach(ev => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${ev.title}</h3>
      <p>Дата: ${ev.date}</p>
      <p>Мест: ${ev.booked}/${ev.seats}</p>
      <button class="btn" onclick="book(${ev.id})">Забронировать</button>
    `;

    container.appendChild(div);
  });
}

window.book = async function(id) {
  await fetch(`${API}/events/${id}/book`, { method: "POST" });
  loadEvents();
};

// PRODUCTS CRUD
async function loadProducts() {
  const res = await fetch(`${API}/products`);
  const products = await res.json();

  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>Цена: ${p.price}</p>
      <p>В наличии: ${p.stock}</p>
      <button class="btn" onclick="editProduct(${p.id})">Редактировать</button>
      <button class="btn" style="background:#e53e3e;margin-left:8px" onclick="deleteProduct(${p.id})">Удалить</button>
    `;

    container.appendChild(div);
  });
}

window.editProduct = async function(id) {
  const res = await fetch(`${API}/products/${id}`);
  if (!res.ok) { alert('Product not found'); return; }
  const p = await res.json();
  document.getElementById('product-id').value = p.id;
  document.getElementById('product-name').value = p.name;
  document.getElementById('product-price').value = p.price;
  document.getElementById('product-stock').value = p.stock;
  document.getElementById('product-cancel').style.display = 'inline-block';
}

window.deleteProduct = async function(id) {
  if (!confirm('Удалить товар?')) return;
  await fetch(`${API}/products/${id}`, { method: 'DELETE' });
  loadProducts();
}

// Product form
const form = document.getElementById('product-form');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('product-id').value;
  const name = document.getElementById('product-name').value;
  const price = document.getElementById('product-price').value;
  const stock = document.getElementById('product-stock').value;

  const body = { name, price: Number(price), stock: Number(stock) };

  if (id) {
    // update
    await fetch(`${API}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
  } else {
    // create
    await fetch(`${API}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
  }

  // reset form
  document.getElementById('product-id').value = '';
  document.getElementById('product-name').value = '';
  document.getElementById('product-price').value = '';
  document.getElementById('product-stock').value = '';
  document.getElementById('product-cancel').style.display = 'none';

  loadProducts();
});

document.getElementById('product-cancel').addEventListener('click', () => {
  document.getElementById('product-id').value = '';
  document.getElementById('product-name').value = '';
  document.getElementById('product-price').value = '';
  document.getElementById('product-stock').value = '';
  document.getElementById('product-cancel').style.display = 'none';
});

// Initial load
loadEvents();
loadProducts();
