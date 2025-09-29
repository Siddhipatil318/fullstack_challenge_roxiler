// frontend/src/components/OwnerDashboard.js
import React, {useState, useEffect} from 'react';
import axios from 'axios';
const API = process.env.REACT_APP_API;

export default function OwnerDashboard(){
  const [data, setData] = useState(null);
  const [responseText, setResponseText] = useState({});
  useEffect(()=>{ load(); }, []);
  async function load(){
    const res = await axios.get(API+'/owner/my-store');
    setData(res.data);
  }
  async function respond(ratingId, text){
    await axios.post(API+`/owner/my-store/ratings/${ratingId}/respond`, { response: text });
    load();
  }
  if (!data) return <div>Loading...</div>;
  return (
    <div style={{padding:20}}>
      <h2>Owner Dashboard — {data.store.name}</h2>
      <div><strong>Address:</strong> {data.store.address}</div>
      <h3>Ratings</h3>
      <table border="1" cellPadding="8">
        <thead><tr><th>User</th><th>Value</th><th>Comment</th><th>Response</th><th>Action</th></tr></thead>
        <tbody>
          {data.ratings.map(r=>(
            <tr key={r.id}>
              <td>{r.User?.name}</td>
              <td>{r.value}</td>
              <td>{r.comment ?? '-'}</td>
              <td>{r.response ?? '-'}</td>
              <td>
                <input value={responseText[r.id] || ''} onChange={e=>setResponseText({...responseText, [r.id]: e.target.value})} />
                <button onClick={()=>respond(r.id, responseText[r.id] || '')}>Respond</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
