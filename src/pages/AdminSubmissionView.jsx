import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/axios.js';
import AnnotationToolbar from '../components/AnnotationToolbar.jsx';
import AnnotationCanvas from '../components/AnnotationCanvas.jsx';

export default function AdminSubmissionView() {
  const { id } = useParams();
  const [sub, setSub] = useState(null);
  const [mode, setMode] = useState('select');
  const [color, setColor] = useState('#ef4444');
  const [width, setWidth] = useState(3);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.get(`/admin/submissions/${id}`).then(({ data }) => setSub(data.submission)).catch(() => setSub(null));
  }, [id]);

  const onClear = () => {
    // Reload the submission to reset the canvas background and annotations visually
    setSub((s) => ({ ...s })); // no-op trigger
  };

  const onExport = async ({ json, dataUrl }) => {
    setMsg('');
    try {
      const { data } = await api.post(`/admin/submissions/${id}/annotate`, {
        annotationJson: json,
        annotatedImageDataUrl: dataUrl
      });
      setSub(data.submission);
      setMsg('Annotation saved.');
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Failed to save annotation');
    }
  };

  const generatePdf = async () => {
    setMsg('');
    try {
      const { data } = await api.post(`/admin/submissions/${id}/generate-pdf`);
      setSub(data.submission);
      setMsg('PDF generated.');
    } catch (e) {
      setMsg(e?.response?.data?.message || 'Failed to generate PDF');
    }
  };

  if (!sub) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold">Patient</h2>
        <p className="text-sm text-gray-600">{sub.name} • {sub.patientId}</p>
        <p className="text-sm text-gray-600">{sub.email}</p>
        <p className="text-sm text-gray-600">Status: <span className="capitalize">{sub.status}</span></p>
      </div>

      <div className="bg-white p-4 rounded shadow space-y-3">
        <AnnotationToolbar
          mode={mode}
          setMode={setMode}
          color={color}
          setColor={setColor}
          width={width}
          setWidth={setWidth}
          onClear={onClear}
          onExport={() => {}}
        />
        {sub.imageUrl && (
          <AnnotationCanvas
            imageUrl={sub.imageUrl}
            mode={mode}
            color={color}
            width={width}
            onExport={onExport}
          />
        )}
        <div className="flex gap-2">
          <button onClick={() => document.querySelector('button.hidden')?.click()} className="px-4 py-2 bg-blue-600 text-white rounded">Save Annotation</button>
          <button onClick={generatePdf} disabled={!sub.annotatedImageUrl} className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50">Generate PDF</button>
          {sub.reportUrl && <a className="px-4 py-2 bg-gray-100 rounded underline text-blue-700" href={sub.reportUrl} target="_blank" rel="noreferrer">Open PDF</a>}
        </div>
        {msg && <div className="text-sm">{msg}</div>}
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Stored Assets</h3>
        <ul className="text-sm list-disc ml-5 space-y-1">
          <li>Original: {sub.imageUrl ? <a className="text-blue-600 underline" href={sub.imageUrl} target="_blank" rel="noreferrer">image</a> : '—'}</li>
          <li>Annotated: {sub.annotatedImageUrl ? <a className="text-blue-600 underline" href={sub.annotatedImageUrl} target="_blank" rel="noreferrer">image</a> : '—'}</li>
          <li>Report: {sub.reportUrl ? <a className="text-blue-600 underline" href={sub.reportUrl} target="_blank" rel="noreferrer">pdf</a> : '—'}</li>
        </ul>
      </div>
    </div>
  );
}
