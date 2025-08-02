'use client'
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/auth/login', { username, password });
      window.location.href = '/dashboard';
    } catch {
      alert('Invalid credentials');
    }
  };

  return (
    <form onSubmit={handleLogin} className="max-w-sm mx-auto mt-10 space-y-4">
      <h1 className="text-xl font-bold">Login</h1>
      <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} className="border w-full p-2" />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="border w-full p-2" />
      <button type="submit" className="bg-green-500 text-white w-full p-2">Login</button>
    </form>
  );
}
