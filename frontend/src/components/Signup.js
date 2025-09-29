// frontend/src/components/Signup.js
import React, { useState } from 'react';
import axios from 'axios';
import { Box, TextField, Button, Alert } from '@mui/material';

const API = process.env.REACT_APP_API || 'http://localhost:4000/api';

export default function Signup({ onAuth }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  async function submit(e) {
    e.preventDefault();
    setMsg('');
    try {
      await axios.post(`${API}/auth/signup`, { name, email, address, password });
      // auto-login after signup
      const res = await axios.post(`${API}/auth/login`, { email, password });
      const { token, role } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + token;
      if (onAuth) onAuth(token, role);
    } catch (error) {
      setMsg(error.response?.data?.error || 'Signup failed');
    }
  }

  return (
    <Box component="form" onSubmit={submit} sx={{ width: '100%', display: 'grid', gap: 2 }}>
      <TextField label="Full name (10-60 chars)" value={name} onChange={e => setName(e.target.value)} fullWidth />
      <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} fullWidth />
      <TextField label="Address" value={address} onChange={e => setAddress(e.target.value)} fullWidth />
      <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} fullWidth />
      <Button type="submit" variant="outlined" fullWidth>Register</Button>
      {msg && <Alert severity="error">{msg}</Alert>}
    </Box>
  );
}
