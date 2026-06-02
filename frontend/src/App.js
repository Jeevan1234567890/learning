import { useEffect, useState } from 'react';
import UserForm  from './components/UserForm';
import UserTable from './components/UserTable';
import { getUsers, createUser, updateUser, deleteUser } from './services/api';
import './App.css';

export default function App() {
  const [users,   setUsers]   = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchUsers(); }, []);

  async function fetchUsers() {
    try {
      setUsers(await getUsers());
    } catch {
      setError('Cannot reach backend. Make sure it is running on port 5000.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(form) {
    setError('');
    try {
      const res = editUser
        ? await updateUser(editUser.id, form)
        : await createUser(form);

      if (!res.ok) {
        const data = await res.json();
        return setError(data.error || 'Request failed');
      }
      await fetchUsers();
      setEditUser(null);
    } catch {
      setError('Network error.');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this user?')) return;
    await deleteUser(id);
    setUsers(prev => prev.filter(u => u.id !== id));
  }

  return (
    <div className="container">
      <h1>User Management</h1>
      <UserForm
        editUser={editUser}
        onSave={handleSave}
        onCancel={() => setEditUser(null)}
        error={error}
      />
      {loading
        ? <p>Loading…</p>
        : <UserTable users={users} onEdit={setEditUser} onDelete={handleDelete} />
      }
    </div>
  );
}
