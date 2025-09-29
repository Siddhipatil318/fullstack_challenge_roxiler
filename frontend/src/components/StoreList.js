// frontend/src/components/StoreList.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Grid, Card, CardContent, Typography, CardActions, Button, Select, MenuItem, Box } from '@mui/material';

const API = process.env.REACT_APP_API || 'http://localhost:4000/api';

export default function StoreList({ role }) {
  const [stores, setStores] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => { load(); }, []);

  async function load() {
    try {
      const res = await axios.get(API + '/stores');
      setStores(res.data);
    } catch (e) {
      alert('Failed to load stores');
    }
  }

  async function submitRating(storeId, value) {
    try {
      await axios.post(`${API}/stores/${storeId}/rate`, { value });
      load();
    } catch (err) {
      alert(err.response?.data?.error || 'Rating failed');
    }
  }

  const filtered = stores.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 2, display:'flex', gap:2 }}>
        <input placeholder="Search by name" value={query} onChange={e => setQuery(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #ccc', flex: 1 }} />
        <Button variant="contained" onClick={() => setStores(filtered)}>Search</Button>
        <Button variant="outlined" onClick={load}>Reset</Button>
      </Box>

      <Grid container spacing={2}>
        {filtered.map(s => (
          <Grid item key={s.id} xs={12} sm={6} md={4}>
            <Card sx={{ minHeight: 160, display:'flex', flexDirection:'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6">{s.name}</Typography>
                <Typography variant="body2" color="text.secondary">{s.address}</Typography>
                <Typography sx={{ mt:1 }}>Overall: {s.averageRating ? s.averageRating.toFixed(2) : '—'}</Typography>
                <Typography sx={{ mt:0.5 }}>Your rating: {s.userRating ?? '—'}</Typography>
              </CardContent>
              <CardActions>
                {role === 'user' && <>
                  <Select size="small" id={`r${s.id}`} defaultValue={s.userRating || 3}>
                    {[1,2,3,4,5].map(n => <MenuItem key={n} value={n}>{n}</MenuItem>)}
                  </Select>
                  <Button onClick={() => submitRating(s.id, Number(document.getElementById('r'+s.id).value))} variant="contained">Submit</Button>
                </>}
                {role === 'store_owner' && <Typography sx={{ ml:1 }}>Owner view</Typography>}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
