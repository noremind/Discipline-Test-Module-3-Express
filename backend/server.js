import express from "express";
import cors from "cors";
import { events, users, products } from "./data.js";

const app = express();
app.use(cors());
app.use(express.json());

// Events endpoints
app.get("/events", (req, res) => {
  res.status(200).json(events);
});

app.get("/events/:id", (req, res) => {
  const event = events.find(e => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ error: "Event not found" });
  res.json(event);
});

app.post("/events", (req, res) => {
  const { title, date, seats } = req.body;
  if (!title || !date || !seats)
    return res.status(400).json({ error: "Missing fields" });

  const newEvent = {
    id: events.length + 1,
    title,
    date,
    seats,
    booked: 0
  };

  events.push(newEvent);
  res.status(201).json(newEvent);
});

app.put("/events/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = events.findIndex(e => e.id === id);

  if (index === -1) return res.status(404).json({ error: "Not found" });

  const { title, date, seats } = req.body;

  events[index] = { id, title, date, seats, booked: 0 };
  res.json(events[index]);
});

app.patch("/events/:id", (req, res) => {
  const event = events.find(e => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ error: "Not found" });

  Object.assign(event, req.body);
  res.json(event);
});

app.delete("/events/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = events.findIndex(e => e.id === id);

  if (index === -1) return res.status(404).json({ error: "Not found" });

  events.splice(index, 1);
  res.json({ message: "Deleted" });
});

app.post("/events/:id/book", (req, res) => {
  const event = events.find(e => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ error: "Not found" });

  if (event.booked >= event.seats)
    return res.status(400).json({ error: "No seats left" });

  event.booked++;
  res.json(event);
});

// Users endpoints
app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const { name } = req.body;

  if (!name) return res.status(400).json({ error: "Name required" });

  const user = { id: users.length + 1, name };
  users.push(user);

  res.status(201).json(user);
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) return res.status(404).json({ error: "Not found" });

  users.splice(index, 1);
  res.json({ message: "Deleted" });
});

// Products endpoints: GET, POST, PUT, DELETE
app.get("/products", (req, res) => {
  // optional query ?q=search
  const q = req.query.q;
  if (q) {
    const filtered = products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
    return res.json(filtered);
  }
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const prod = products.find(p => p.id === Number(req.params.id));
  if (!prod) return res.status(404).json({ error: "Product not found" });
  res.json(prod);
});

app.post("/products", (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || price === undefined || stock === undefined)
    return res.status(400).json({ error: "Missing fields" });

  const newProd = {
    id: products.length + 1,
    name,
    price: Number(price),
    stock: Number(stock)
  };
  products.push(newProd);
  res.status(201).json(newProd);
});

app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Not found" });

  const { name, price, stock } = req.body;
  if (!name || price === undefined || stock === undefined)
    return res.status(400).json({ error: "Missing fields" });

  products[index] = { id, name, price: Number(price), stock: Number(stock) };
  res.json(products[index]);
});

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Not found" });

  products.splice(index, 1);
  res.json({ message: "Deleted" });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
