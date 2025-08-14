const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// DB Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",  // change if you have a password
  password: "",  // set your MySQL password if needed
  database: "mydb"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// --- CRUD Routes ---

// CREATE (POST)
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  db.query("INSERT INTO users (name, email) VALUES (?, ?)", [name, email], (err, result) => {
    if (err) throw err;
    res.send({ message: "User added!", id: result.insertId });
  });
});

// READ (GET all)
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) throw err;
    res.send(results);
  });
});

// READ (GET one)
app.get("/users/:id", (req, res) => {
  db.query("SELECT * FROM users WHERE id = ?", [req.params.id], (err, result) => {
    if (err) throw err;
    res.send(result);
  });
});

// UPDATE (PUT)
app.put("/users/:id", (req, res) => {
  const { name, email } = req.body;
  db.query("UPDATE users SET name=?, email=? WHERE id=?", [name, email, req.params.id], (err) => {
    if (err) throw err;
    res.send({ message: "User updated!" });
  });
});

// DELETE
app.delete("/users/:id", (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], (err) => {
    if (err) throw err;
    res.send({ message: "User deleted!" });
  });
});

// Start server
app.listen(3000, () => console.log("🚀 Server running on port 3000"));
