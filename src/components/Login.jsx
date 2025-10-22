import React, { useState } from 'react';
import './Auth.css';

export default function Login({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    try {
    const res = await fetch('http://localhost:5174/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});

setTimeout(() => {
        onNavigate('home'); // replace 'home' with your home route key
      }, 1000);


    
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
  setMessage(`Welcome back, ${data.name}`);
  // store simple session token and user
  if (data.token) localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify({ id: data.id, name: data.name, email: data.email }));
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="auth">
      <div className="card">
        <h2>Log in</h2>
        <p className="subtitle">Welcome back — please enter your details to continue.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />
          <label>Password</label>
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" required />
          <button type="submit">Log in</button>
        </form>
        {message && <p className={`feedback ${message.toLowerCase().includes('welcome') ? 'success' : 'error'}`}>{message}</p>}
        <p className="small-action">Don't have an account?<button onClick={() => onNavigate('signup')}>Sign up</button></p>
      </div>
    </div>
  );
}
