const { users, getNextId } = require('../data/users');

const getUsers = (req, res) => {
  res.json(users);
};

const createUser = (req, res) => {
  const { name, email, role } = req.body;
  if (!name || !email || !role)
    return res.status(400).json({ error: 'name, email and role are required' });

  const user = { id: getNextId(), name, email, role };
  users.push(user);
  res.status(201).json(user);
};

const updateUser = (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ error: 'User not found' });

  const { name, email, role } = req.body;
  if (!name || !email || !role)
    return res.status(400).json({ error: 'name, email and role are required' });

  users[index] = { id, name, email, role };
  res.json(users[index]);
};

const deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ error: 'User not found' });

  users.splice(index, 1);
  res.status(204).send();
};

module.exports = { getUsers, createUser, updateUser, deleteUser };
