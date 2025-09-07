import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'patient' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const user = await register(form);
      if (user.role === 'admin') nav('/admin');
      else nav('/patient/upload');
    } catch (e) {
      setErr(e?.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-xl font-semibold mb-4">Register</h1>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border rounded px-3 py-2" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/>
        <input className="w-full border rounded px-3 py-2" placeholder="Email" type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/>
        <input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})}/>
        <select className="w-full border rounded px-3 py-2" value={form.role} onChange={(e)=>setForm({...form,role:e.target.value})}>
          <option value="patient">Patient</option>
          <option value="admin">Admin</option>
        </select>
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <button className="w-full bg-blue-600 text-white rounded py-2">Create account</button>
      </form>
      <p className="text-sm mt-3">Have an account? <Link to="/login" className="text-blue-600 underline">Login</Link></p>
    </div>
  );
}
