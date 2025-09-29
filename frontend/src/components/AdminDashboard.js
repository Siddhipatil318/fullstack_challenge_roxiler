// frontend/src/components/AdminDashboard.js
import React, {useState, useEffect} from 'react';
import axios from 'axios';

const API = process.env.REACT_APP_API;

export default function AdminDashboard(){
  const [users, setUsers] = useState([]);
  useEffect(()=>{ load(); }, []);
  async function load(){
    const res = await axios.get(API+'/admin/users');
    setUsers(res.data);
  }
  async function changeRole(id, role){
    await axios.patch(API+`/admin/users/${id}/role`, { role });
    load();
  }
  return (
    <div style={{padding:20}}>
      <h2>Admin Dashboard — Users</h2>
      <table border="1" cellPadding="8">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr></thead>
        <tbody>
          {users.map(u=>(
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <select defaultValue={u.role} onChange={e=>changeRole(u.id, e.target.value)}>
                  <option value="user">user</option>
                  <option value="store_owner">store_owner</option>
                  <option value="admin">admin</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
