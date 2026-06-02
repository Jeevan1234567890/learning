let users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin'  },
  { id: 2, name: 'Bob Smith',     email: 'bob@example.com',   role: 'User'   },
  { id: 3, name: 'Carol White',   email: 'carol@example.com', role: 'Editor' },
];
let nextId = 4;

module.exports = { users, getNextId: () => nextId++ };
