import { useEffect, useState } from 'react';
import { api } from '../api/axios';

export default function MySubmissions() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    api.get('/submissions/my').then(({ data }) => setRows(data.submissions || [])).catch(() => setRows([]));
  }, []);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h1 className="text-xl font-semibold mb-4">My Submissions</h1>
      <div className="overflow-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2 pr-4">Patient ID</th>
              <th className="py-2 pr-4">Name</th>
              <th className="py-2 pr-4">Status</th>
              <th className="py-2 pr-4">Report</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r._id} className="border-b">
                <td className="py-2 pr-4">{r.patientId}</td>
                <td className="py-2 pr-4">{r.name}</td>
                <td className="py-2 pr-4 capitalize">{r.status}</td>
                <td className="py-2 pr-4">
                  {r.reportUrl ? <a className="text-blue-600 underline" href={r.reportUrl} target="_blank" rel="noreferrer">Download</a> : '—'}
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td className="py-4 text-gray-500" colSpan="4">No submissions yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
