import React, { useState } from 'react';
import { Box, Paper, Typography, Link } from '@mui/material';
import Login from './Login';
import Signup from './Signup';


export default function AuthPage({ onAuth }) {
  const [showSignup, setShowSignup] = useState(false);
  return (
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
        elevation={10}
        sx={{
          width: { xs: '90%', sm: 420 },
          p: 4,
          borderRadius: 4,
          bgcolor: 'rgba(255,255,255,0.25)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.3)',
          textAlign: 'center',
        }}
      >
<Typography
  variant="h4"
  sx={{
    mb: 2,
    fontWeight: 600,
    color: 'black !important'
  }}
>
  Welcome
</Typography>



        {showSignup ? (
          <Signup onSignup={onAuth} />
        ) : (
          <Login onLogin={onAuth} />
        )}

        <Box sx={{ mt: 2 }}>
          <Link
            component="button"
            variant="body2"
            underline="hover"
            sx={{ color: '#fff' }}
            onClick={() => setShowSignup(!showSignup)}
          >
            {showSignup
              ? 'Already have an account? Login'
              : "Don't have an account? Register"}
          </Link>
        </Box>
      </Paper>
    </Box>
  );
}
