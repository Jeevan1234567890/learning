const BASE = 'http://localhost:5000/api/users';

export const getUsers    = ()           => fetch(BASE).then(r => r.json());
export const createUser  = (data)       => fetch(BASE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
export const updateUser  = (id, data)   => fetch(`${BASE}/${id}`, { method: 'PUT',  headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
export const deleteUser  = (id)         => fetch(`${BASE}/${id}`, { method: 'DELETE' });
