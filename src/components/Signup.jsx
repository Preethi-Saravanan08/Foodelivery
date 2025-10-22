import React, { useState } from 'react';
import './Auth.css';

export default function Signup({ onNavigate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    try {
      const res = await fetch('http://localhost:5174/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Signup failed');
  setMessage('Signup successful — you can now log in');
  setName(''); setEmail(''); setPassword('');
  if (data.token) localStorage.setItem('token', data.token);
  // auto-navigate to login so user can proceed
  setTimeout(() => onNavigate('login'), 900);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div className="auth">
      <div className="card">
        <h2>Create account</h2>
        <p className="subtitle">Join SpiceExpress today — it's quick and easy.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} required />
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />
          <label>Password</label>
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" required />
          <button type="submit">Create account</button>
        </form>
        {message && <p className={`feedback ${message.toLowerCase().includes('success') || message.toLowerCase().includes('welcome') ? 'success' : 'error'}`}>{message}</p>}
        <p className="small-action">Have an account?<button onClick={() => onNavigate('login')}>Log in</button></p>
      </div>
    </div>
  );
}
