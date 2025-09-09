import React, { useEffect, useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(r=>r.json());

function matchIcon(game){
  if(game.toLowerCase().includes('football') || game.toLowerCase().includes('f c') || game.toLowerCase().includes('efootball')) {
    return '⚽';
  }
  if(game.toLowerCase().includes('call of duty') || game.toLowerCase().includes('cod')) return '🔫';
  if(game.toLowerCase().includes('rocket')) return '🚀';
  if(game.toLowerCase().includes('fortnite')) return '🪂';
  return '🎮';
}

export default function Home(){
  const { data, error, mutate } = useSWR('/api/matches', fetcher, { refreshInterval: 5000 });
  const matches = data?.matches || [];
  const [form, setForm] = useState({ game: 'eFootball 25', stake: 10, mode: '1v1', platform: 'PC', region: 'EU', host: 'You' });
  const [creating, setCreating] = useState(false);

  useEffect(()=>{ /* hydrate */ },[]);

  async function createMatch(e){
    e.preventDefault();
    setCreating(true);
    const res = await fetch('/api/matches', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) });
    if(res.ok){ mutate(); setForm({ ...form, stake:10 }); }
    setCreating(false);
  }

  return (
    <div className="container">
      <h1 style={{fontSize:28}}>DuelArcade — Demo</h1>
      <div style={{display:'flex', gap:16, marginTop:16}}>
        <div style={{flex:2}}>
          <div className="card">
            <h3>Live Lobby</h3>
            {matches.length===0 && <div>Loading...</div>}
            <div style={{display:'grid', gap:8, marginTop:8}}>
              {matches.map(m=>(
                <div key={m.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:12, borderRadius:8, background:'rgba(255,255,255,0.02)'}}>
                  <div style={{display:'flex', gap:12, alignItems:'center'}}>
                    <div style={{width:36,height:36,display:'grid',placeItems:'center',background:'rgba(255,255,255,0.03)',borderRadius:8}}>{matchIcon(m.game)}</div>
                    <div>
                      <div style={{fontWeight:600}}>{m.game} • {m.mode}</div>
                      <div style={{fontSize:12,color:'#9aa0b4'}}>Stake ${m.stake} • {m.region} • {m.platform}</div>
                    </div>
                  </div>
                  <div>
                    <button style={{padding:'8px 12px',borderRadius:8}}>Join</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{flex:1}}>
          <div className="card">
            <h3>Create Match</h3>
            <form onSubmit={createMatch} style={{display:'grid', gap:8}}>
              <label>Game
                <input value={form.game} onChange={e=>setForm({...form, game:e.target.value})} />
              </label>
              <label>Platform
                <input value={form.platform} onChange={e=>setForm({...form, platform:e.target.value})} />
              </label>
              <label>Stake ($)
                <input type="number" value={form.stake} onChange={e=>setForm({...form, stake:Number(e.target.value)})} />
              </label>
              <label>Mode
                <select value={form.mode} onChange={e=>setForm({...form, mode:e.target.value})}>
                  <option>1v1</option>
                  <option>2v2</option>
                </select>
              </label>
              <button type="submit" disabled={creating} style={{padding:8,borderRadius:8}}>{creating?'Publishing...':'Publish Match'}</button>
            </form>
          </div>
          <div style={{height:12}}/>
          <div className="card">
            <h3>Quick Notes</h3>
            <ul>
              <li>Demo backend using Next.js API routes (in-memory).</li>
              <li>Persisting or production ready storage (Supabase/Postgres) is next step.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
