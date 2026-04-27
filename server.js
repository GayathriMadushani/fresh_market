const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// 🔌 MySQL connection
const PORT =process.env.PORT || 3000;
const db = mysql.createConnection({
  host: proocess.env.MYSQLHOST || "localhost",
  user:  proocess.env.MYSQLUSER || "root",
  password:  proocess.env.MYSQLPASSWORD || "",   // put your MySQL password
  database:  proocess.env.MYSQLDATABASE || "shopping",
  port:  proocess.env.MYSQLPORT || 3306 
});

db.connect(err => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

// 📦 Save order (example)
app.post('/order', (req, res) => {
  const { name, product } = req.body;

  const sql = "INSERT INTO orders (name, product) VALUES (?, ?)";
  db.query(sql, [name, product], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send("Order saved ✅");
    }
  });
});

app.listen(PORT, () => console.log("Server running on ${PORT})"));
app.get("/orders", (req, res) => {
    const sql = "SELECT * FROM orders ORDER BY O_ID DESC";

    db.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Error fetching orders");
        }

        res.json(result);
    });
});
app.get("/invoice/:id", (req, res) => {
    const id = req.params.id;

    db.query("SELECT * FROM orders WHERE O_ID = ?", [id], (err, result) => {
        if (err) return res.status(500).send(err);

        res.json(result[0]);
    });
});