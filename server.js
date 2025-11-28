const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const db = new sqlite3.Database('./db.sqlite');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname))); // sirve archivos estáticos
app.use(session({
  secret: 'booktalk-secret',
  resave: false,
  saveUninitialized: true
}));

// Crear tabla usuarios si no existe
db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT,
  bio TEXT,
  foto TEXT
)`);

// Registro
app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  db.run(`INSERT INTO users (username, password) VALUES (?, ?)`, [username, hashed], (err) => {
    if (err) return res.send("Error: usuario ya existe");
    res.redirect('/perfil.html');
  });
});

// Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  db.get(`SELECT * FROM users WHERE username = ?`, [username], async (err, user) => {
    if (!user) return res.send("Usuario no encontrado");
    const match = await bcrypt.compare(password, user.password);
    if (match) {
      req.session.user = user;
      res.redirect('/perfil.html');
    } else {
      res.send("Contraseña incorrecta");
    }
  });
});

// Actualizar perfil
app.post('/update-profile', (req, res) => {
  if (!req.session.user) return res.send("No has iniciado sesión");
  const { bio, foto } = req.body;
  db.run(`UPDATE users SET bio = ?, foto = ? WHERE id = ?`,
    [bio, foto, req.session.user.id],
    (err) => {
      if (err) return res.send("Error al actualizar perfil");
      res.redirect('/perfil.html');
    });
});

// Servidor
app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
