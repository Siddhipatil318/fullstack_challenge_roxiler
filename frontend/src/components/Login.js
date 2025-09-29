// frontend/src/components/Login.js
import React, { useState } from 'react';
import axios from 'axios';
import { Box, TextField, Button, Alert } from '@mui/material';

const API = process.env.REACT_APP_API || 'http://localhost:4000/api';

export default function Login({ onAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    setErr('');
    try {
      const res = await axios.post(`${API}/auth/login`, { email, password });
      const { token, role } = res.data;

      // Save token & role for later use
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + token;

      if (onAuth) onAuth(token, role);
    } catch (error) {
      setErr(error.response?.data?.error || 'Login failed');
    }
  }

  return (
    <Box
      component="form"
      onSubmit={submit}
      sx={{
        width: '100%',
        display: 'grid',
        gap: 2,
        mb: 4, // 👈 adds bottom margin so there’s space before the signup form
      }}
    >
      <TextField
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        autoFocus
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
      />
      <Button type="submit" variant="contained" fullWidth sx={{ mb: 2 }}>
        Login
      </Button>
      {err && <Alert severity="error">{err}</Alert>}
    </Box>
  );
}
