export default function AnnotationToolbar({ mode, setMode, color, setColor, width, setWidth, onClear, onExport }) {
  const btn = (m, label) => (
    <button
      onClick={() => setMode(m)}
      className={`px-3 py-1 rounded border ${mode === m ? 'bg-blue-600 text-white' : 'bg-white'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-wrap gap-2 items-center">
      {btn('select', 'Select')}
      {btn('free', 'Freehand')}
      {btn('rect', 'Rect')}
      {btn('circle', 'Circle')}
      {btn('arrow', 'Arrow')}
      <label className="ml-2 text-sm">Color</label>
      <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
      <label className="ml-2 text-sm">Width</label>
      <input type="number" min="1" max="20" value={width} onChange={(e) => setWidth(+e.target.value)} className="w-16 border rounded px-2 py-1" />
      <button onClick={onClear} className="px-3 py-1 rounded border bg-white">Clear</button>
      <button onClick={onExport} className="px-3 py-1 rounded bg-green-600 text-white">Save Annotation</button>
    </div>
  );
}
