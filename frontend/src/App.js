// frontend/src/App.js
import { Box, Paper, Typography } from '@mui/material';
import React, {useState, useEffect} from 'react';
import axios from 'axios';
import Login from './components/Login';
import Signup from './components/Signup';
import StoreList from './components/StoreList';
import AdminDashboard from './components/AdminDashboard';
import OwnerDashboard from './components/OwnerDashboard';
import NavBar from './components/NavBar';

const API = process.env.REACT_APP_API || 'http://localhost:4000/api';

function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(localStorage.getItem('role'));

  useEffect(()=> {
    if (token) axios.defaults.headers.common['Authorization'] = 'Bearer '+token;
  }, [token]);

  function logout() {
    localStorage.clear();
    setToken(null);
    setRole(null);
    window.location.hash = '';
  }


if (!token) return (
  <Box
    sx={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      bgcolor: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
      p: 2,
    }}
  >
    <Paper
      elevation={8}
      sx={{
        width: 420,               // 🔒 fixed width
        minHeight: 520,           // 🔒 fixed height so both forms match
        p: 4,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        textAlign: 'center',
        borderRadius: 4,
        bgcolor: 'rgba(255,255,255,0.2)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.3)',
      }}
    >
      <Typography variant="h4" sx={{ mb: 3, color: '#fff', fontWeight: 600 }}>
        Welcome
      </Typography>

      {/* Place both components inside; each will naturally fill */}
      <Login
        onLogin={(t, r) => {
          setToken(t);
          setRole(r);
          localStorage.setItem('token', t);
          localStorage.setItem('role', r);
        }}
      />
      <Signup />
    </Paper>
  </Box>
);

  return (
    <div>
      <NavBar onLogout={logout} role={role} />
      <div style={{padding:20}}>
        {window.location.hash === '#/admin' && role==='admin' && <AdminDashboard />}
        {window.location.hash === '#/owner' && role==='store_owner' && <OwnerDashboard />}
        {window.location.hash === '' && <StoreList role={role} />}
      </div>
    </div>
  );
}

export default App;
