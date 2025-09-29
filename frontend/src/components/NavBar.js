// frontend/src/components/NavBar.js
import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

export default function NavBar({ onLogout, role }) {
  return (
    <AppBar position="static" color="primary" elevation={3}>
      <Toolbar>
        <IconButton edge="start" color="inherit" sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          MyStores
        </Typography>

        <Box sx={{ display: 'flex', gap: 1 }}>
          {role === 'admin' && <Button color="inherit" href="#/admin">Admin</Button>}
          {role === 'store_owner' && <Button color="inherit" href="#/owner">Owner</Button>}
          <Button color="inherit" onClick={onLogout}>Logout</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
