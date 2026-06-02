import { useEffect, useState } from 'react';
import './App.css';

const API = 'http://localhost:5000/api/users';

const empty = { name: '', email: '', role: '' };

export default function App() {
  const [users, setUsers]     = useState([]);
  const [form, setForm]       = useState(empty);
  const [editId, setEditId]   = useState(null);
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchUsers(); }, []);

  async function fetchUsers() {
    try {
      const res = await fetch(API);
      setUsers(await res.json());
    } catch {
      setError('Cannot reach backend. Make sure it is running on port 5000.');
    } finally {
      setLoading(false);
    }
  }

  function startEdit(user) {
    setEditId(user.id);
    setForm({ name: user.name, email: user.email, role: user.role });
    setError('');
  }

  function cancelEdit() {
    setEditId(null);
    setForm(empty);
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const method = editId ? 'PUT' : 'POST';
    const url    = editId ? `${API}/${editId}` : API;
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        return setError(data.error || 'Request failed');
      }
      await fetchUsers();
      cancelEdit();
    } catch {
      setError('Network error.');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this user?')) return;
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    setUsers(prev => prev.filter(u => u.id !== id));
  }

  return (
    <div className="container">
      <h1>User Management</h1>

      <form className="user-form" onSubmit={handleSubmit}>
        <h2>{editId ? 'Edit User' : 'Add User'}</h2>
        {error && <p className="error">{error}</p>}
        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />
        <select
          value={form.role}
          onChange={e => setForm({ ...form, role: e.target.value })}
          required
        >
          <option value="">Select role…</option>
          <option>Admin</option>
          <option>Editor</option>
          <option>User</option>
        </select>
        <div className="form-actions">
          <button type="submit">{editId ? 'Update' : 'Add'}</button>
          {editId && <button type="button" className="cancel" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr><td colSpan={5} className="empty">No users found.</td></tr>
            ) : users.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><span className={`badge ${u.role.toLowerCase()}`}>{u.role}</span></td>
                <td>
                  <button className="edit-btn"   onClick={() => startEdit(u)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
