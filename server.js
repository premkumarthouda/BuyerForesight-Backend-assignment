const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store
let users = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com" },
    { id: 2, name: "Bob Smith", email: "bob@example.com" }
];

// GET /users - List with search and sort
app.get('/users', (req, res) => {
    let { search, sort, order } = req.query;
    let results = [...users];

    // 1. Filtering (Search)
    if (search) {
        results = results.filter(u => 
            u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase())
        );
    }

    // 2. Dynamic Sorting (Works for 'name' or 'email')
    if (sort === 'name' || sort === 'email') {
        results.sort((a, b) => {
            const valA = a[sort].toLowerCase();
            const valB = b[sort].toLowerCase();
            
            if (order === 'desc') {
                return valB.localeCompare(valA);
            } else {
                return valA.localeCompare(valB);
            }
        });
    }

    res.json(results);
});

// GET /users/:id - Get details
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    user ? res.json(user) : res.status(404).send("User not found");
});

// POST /users - Create
app.post('/users', (req, res) => {
    // req.body is only populated if the request is a POST, PUT, or PATCH
    const newUser = { id: users.length + 1, ...req.body }; 
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT /users/:id - Update
app.put('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("User not found");
    users[index] = { ...users[index], ...req.body };
    res.json(users[index]);
});

// DELETE /users/:id - Delete
app.delete('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send("User not found");
    users = users.filter(u => u.id !== parseInt(req.params.id));
    res.status(204).send();
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));