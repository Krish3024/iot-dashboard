'use client'
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('/api/auth/register', { username, password });
    router.push('/login');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-10 space-y-4">
      <h1 className="text-xl font-bold">Register</h1>
      <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} className="border w-full p-2" />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="border w-full p-2" />
      <button type="submit" className="bg-blue-500 text-white w-full p-2">Register</button>
    </form>
  );
}
