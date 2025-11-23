import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [orgName, setOrgName] = useState('');
  const [adminName, setAdminName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { orgName, adminName, email, password });
      localStorage.setItem('token', res.data.token);
      nav('/employees');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl mb-4">Create Organisation</h2>
      <input className="w-full p-2 border mb-2" placeholder="Organisation" value={orgName} onChange={e=>setOrgName(e.target.value)} />
      <input className="w-full p-2 border mb-2" placeholder="Admin name" value={adminName} onChange={e=>setAdminName(e.target.value)} />
      <input className="w-full p-2 border mb-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="w-full p-2 border mb-2" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="px-4 py-2 bg-green-600 text-white rounded">Create</button>
    </form>
  );
}
EOF