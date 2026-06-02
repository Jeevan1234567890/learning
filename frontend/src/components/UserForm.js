import { useState, useEffect } from 'react';

const empty = { name: '', email: '', role: '' };

export default function UserForm({ editUser, onSave, onCancel, error }) {
  const [form, setForm] = useState(editUser || empty);

  useEffect(() => {
    setForm(editUser || empty);
  }, [editUser]);

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2>{editUser ? 'Edit User' : 'Add User'}</h2>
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
        <button type="submit">{editUser ? 'Update' : 'Add'}</button>
        {editUser && <button type="button" className="cancel" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
