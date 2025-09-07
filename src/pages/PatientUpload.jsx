import { useState } from 'react';
import { api } from '../api/axios';

export default function PatientUpload() {
  const [form, setForm] = useState({ name: '', patientId: '', email: '', note: '' });
  const [file, setFile] = useState(null);
  const [resMsg, setResMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setResMsg('');
    const fd = new FormData();
    fd.append('name', form.name);
    fd.append('patientId', form.patientId);
    fd.append('email', form.email);
    fd.append('note', form.note);
    fd.append('image', file);
    try {
      await api.post('/submissions', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setResMsg('Uploaded successfully');
      setForm({ name: '', patientId: '', email: '', note: '' });
      setFile(null);
    } catch (e) {
      setResMsg(e?.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-xl font-semibold mb-4">Upload Teeth Photo</h1>
      <form onSubmit={submit} className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="border rounded px-3 py-2" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/>
          <input className="border rounded px-3 py-2" placeholder="Patient ID" value={form.patientId} onChange={(e)=>setForm({...form,patientId:e.target.value})}/>
        </div>
        <input className="border rounded px-3 py-2 w-full" placeholder="Email" type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/>
        <textarea className="border rounded px-3 py-2 w-full" placeholder="Note" value={form.note} onChange={(e)=>setForm({...form,note:e.target.value})}/>
        <input className="block w-full" type="file" accept="image/*" onChange={(e)=>setFile(e.target.files?.[0] || null)} />
        <button disabled={!file} className="bg-blue-600 text-white rounded px-4 py-2 disabled:opacity-50">Submit</button>
      </form>
      {resMsg && <p className="mt-3 text-sm">{resMsg}</p>}
    </div>
  );
}
