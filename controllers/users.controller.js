let users = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
];

let nextId = 3;

const getUsers = (req, res) => {
    res.status(200).json(users);
};

const getUserById = (req, res) => {
    const user = users.find((u) => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
};

const createUser = (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: "name and email are required" });
    }
    const newUser = { id: nextId++, name, email };
    users.push(newUser);
    res.status(201).json(newUser);
};

const updateUser = (req, res) => {
    const index = users.findIndex((u) => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: "User not found" });
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: "name and email are required" });
    }
    users[index] = { ...users[index], name, email };
    res.status(200).json(users[index]);
};

const deleteUser = (req, res) => {
    const index = users.findIndex((u) => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: "User not found" });
    const deleted = users.splice(index, 1)[0];
    res.status(200).json({ message: "User deleted", user: deleted });
};

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
