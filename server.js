// ✅ server.js — Gatekeeper App
const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Path to users.json
const usersFile = path.join(__dirname, 'users.json');

// Middleware
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve HTML files directly (signup.html, login.html, index.html)

// 🏠 Home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 📝 Signup page route
app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'signup.html'));
});

// 🔐 Login page route
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

// 🧾 Read users from users.json
function readUsers() {
  try {
    const data = fs.readFileSync(usersFile, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return []; // Return empty array if file not found
  }
}

// 💾 Write users to users.json
function writeUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// 🧍‍♂️ Signup API
app.post('/api/signup', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  const users = readUsers();

  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'Username already exists!' });
  }

  users.push({ username, password });
  writeUsers(users);

  res.json({ message: 'Signup successful! You can now login.' });
});

// 🔑 Login API
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  const users = readUsers();

  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid username or password.' });
  }

  res.json({ message: `Welcome back, ${username}! Login successful.` });
});

// 🚀 Start the server
app.listen(PORT, () => {
  console.log(`✅ Gatekeeper running on http://localhost:${PORT}`);
});
