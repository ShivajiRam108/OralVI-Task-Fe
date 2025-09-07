import { useEffect, useRef, useState } from 'react';
// import fabric  from 'fabric';
import * as fabric from 'fabric';

export default function AnnotationCanvas({ imageUrl, onExport, color, width, mode }) {
  const canvasRef = useRef(null);
  const fabricRef = useRef(null);
  const drawingRef = useRef({ active: false, obj: null, start: { x: 0, y: 0 } });

  useEffect(() => {
    const canvas = new fabric.Canvas(canvasRef.current, {
      selection: true,
      backgroundColor: '#fff',
      preserveObjectStacking: true
    });
    fabricRef.current = canvas;

    const loadBg = () => new Promise((resolve, reject) => {
      fabric.Image.fromURL(imageUrl, (img) => {
        // Fit to width of 900 or less
        const maxW = 900;
        const scale = Math.min(1, maxW / img.width);
        const w = img.width * scale;
        const h = img.height * scale;
        canvas.setWidth(w);
        canvas.setHeight(h);
        img.set({ selectable: false, evented: false });
        canvas.setBackgroundImage(img, canvas.renderAll.bind(canvas));
        resolve();
      }, { crossOrigin: 'anonymous' });
    });

    loadBg();

    return () => {
      canvas.dispose();
    };
  }, [imageUrl]);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    // Tool switching
    canvas.isDrawingMode = (mode === 'free');
    if (mode === 'free') {
      canvas.freeDrawingBrush.color = color;
      canvas.freeDrawingBrush.width = width;
    }

    const down = (opt) => {
      const { x, y } = canvas.getPointer(opt.e);
      drawingRef.current.active = true;
      drawingRef.current.start = { x, y };
      let obj = null;

      if (mode === 'rect') {
        obj = new fabric.Rect({ left: x, top: y, width: 0, height: 0, stroke: color, fill: 'rgba(0,0,0,0)', strokeWidth: width });
        canvas.add(obj);
      } else if (mode === 'circle') {
        obj = new fabric.Ellipse({ left: x, top: y, rx: 0, ry: 0, stroke: color, fill: 'rgba(0,0,0,0)', strokeWidth: width, originX: 'left', originY: 'top' });
        canvas.add(obj);
      } else if (mode === 'arrow') {
        // Arrow: line + triangle head
        const line = new fabric.Line([x, y, x, y], { stroke: color, strokeWidth: width, selectable: true });
        const head = new fabric.Triangle({ left: x, top: y, width: 12 + width*1.2, height: 12 + width*1.2, fill: color, originX: 'center', originY: 'center', angle: 0 });
        obj = new fabric.Group([line, head], { selectable: true });
        canvas.add(obj);
      }
      drawingRef.current.obj = obj;
    };

    const move = (opt) => {
      if (!drawingRef.current.active) return;
      if (mode === 'free' || mode === 'select') return;

      const { x, y } = canvas.getPointer(opt.e);
      const { start, obj } = drawingRef.current;
      if (!obj) return;

      if (obj.type === 'rect') {
        obj.set({ width: Math.abs(x - start.x), height: Math.abs(y - start.y), left: Math.min(x, start.x), top: Math.min(y, start.y) });
        obj.setCoords();
      } else if (obj.type === 'ellipse') {
        const rx = Math.abs(x - start.x) / 2;
        const ry = Math.abs(y - start.y) / 2;
        obj.set({ rx, ry, left: Math.min(x, start.x), top: Math.min(y, start.y) });
        obj.setCoords();
      } else if (obj.type === 'group' && mode === 'arrow') {
        const [line, head] = obj._objects;
        line.set({ x1: start.x, y1: start.y, x2: x, y2: y });
        const angle = (Math.atan2(y - start.y, x - start.x) * 180) / Math.PI;
        head.set({ left: x, top: y, angle });
        obj.addWithUpdate();
      }
      canvas.requestRenderAll();
    };

    const up = () => {
      drawingRef.current.active = false;
      drawingRef.current.obj = null;
    };

    canvas.on('mouse:down', down);
    canvas.on('mouse:move', move);
    canvas.on('mouse:up', up);

    return () => {
      canvas.off('mouse:down', down);
      canvas.off('mouse:move', move);
      canvas.off('mouse:up', up);
    };
  }, [mode, color, width]);

  const handleExport = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const json = canvas.toJSON();
    const dataUrl = canvas.toDataURL({ format: 'png', quality: 1 });
    onExport({ json, dataUrl });
  };

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    // Update drawing brush and selection when switching
    if (mode === 'free') {
      canvas.isDrawingMode = true;
      canvas.freeDrawingBrush.color = color;
      canvas.freeDrawingBrush.width = width;
    } else {
      canvas.isDrawingMode = false;
    }
    canvas.requestRenderAll();
  }, [mode, color, width]);

  return (
    <div className="w-full overflow-auto border rounded">
      <canvas ref={canvasRef} />
      {/* Hidden export trigger, parent provides button in toolbar */}
      <button type="button" onClick={handleExport} className="hidden">Export</button>
    </div>
  );
}
