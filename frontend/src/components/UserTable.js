export default function UserTable({ users, onEdit, onDelete }) {
  if (users.length === 0)
    return <p className="empty">No users found.</p>;

  return (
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
        {users.map(u => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td><span className={`badge ${u.role.toLowerCase()}`}>{u.role}</span></td>
            <td>
              <button className="edit-btn"   onClick={() => onEdit(u)}>Edit</button>
              <button className="delete-btn" onClick={() => onDelete(u.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
