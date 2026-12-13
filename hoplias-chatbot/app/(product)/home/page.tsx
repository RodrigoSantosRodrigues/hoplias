'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';
import { ArrowRight, ChevronLeft, ChevronRight, ImagePlus, Microscope, Upload } from 'lucide-react';
import { convertImage, getBySearch } from '../../../src/services/kariotype-service';
import { isAcceptedFileType } from '../../../src/helpers/Utils';
import { workArea } from '../../../src/constants/defaultValues';

const STATUS_KEYS = {
  PENDING: 'status.pending',
  CANCELED: 'status.canceled',
  COMPLETED: 'status.completed',
  PLANNED: 'status.planned',
  PAUSED: 'status.paused',
  SEGMENTED_CHROMOSOMES: 'status.segmented_chromosomes',
  CENTROMERE_LOCALIZED: 'status.centromere_localized',
  CLASSIFIED_CHROMOSOMES: 'status.classified_chromosomes',
  IDEOGRAM_BUILDED: 'status.ideogram_builded',
};

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('preview'));
    image.src = src;
  });
}

function isTiff(file) {
  const name = (file.name || '').toLowerCase();
  return name.endsWith('.tif') || name.endsWith('.tiff') || file.type === 'image/tiff' || file.type === 'image/tif';
}

async function decodeTiff(file) {
  const UTIF = (await import('../../../src/vendor/UTIF')).default || (await import('../../../src/vendor/UTIF'));
  const buffer = await file.arrayBuffer();
  const pages = UTIF.decode(buffer);
  if (!pages.length) throw new Error('tiff');
  UTIF.decodeImage(buffer, pages[0]);
  const rgba = UTIF.toRGBA8(pages[0]);
  const width = pages[0].width;
  const height = pages[0].height;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  const imageData = context.createImageData(width, height);
  imageData.data.set(rgba);
  context.putImageData(imageData, 0, 0);
  return {
    name: file.name,
    type: 'image/png',
    size: file.size,
    width,
    height,
    dataURL: canvas.toDataURL('image/png'),
  };
}

async function previewFile(file) {
  if (isTiff(file)) return decodeTiff(file);
  const dataURL = await readFile(file);
  const image = await loadImage(dataURL);
  return {
    name: file.name,
    type: file.type || 'image/png',
    size: file.size,
    width: image.width,
    height: image.height,
    dataURL,
  };
}

function drawPreview(canvas, dataURL) {
  if (!canvas || !dataURL) return;
  const image = new Image();
  image.onload = () => {
    const maxWidth = canvas.parentElement ? canvas.parentElement.clientWidth - 48 : 640;
    const scale = Math.min(1, maxWidth / image.width, 280 / image.height);
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
  };
  image.src = dataURL;
}

function pageSizeForWidth(width) {
  if (width < 700) return 1;
  if (width < 1100) return 2;
  if (width < 1600) return 3;
  return 4;
}

function statusTone(status) {
  if (status === 'CLASSIFIED_CHROMOSOMES' || status === 'COMPLETED' || status === 'IDEOGRAM_BUILDED') return 'ok';
  if (status === 'CENTROMERE_LOCALIZED' || status === 'SEGMENTED_CHROMOSOMES') return 'info';
  if (status === 'CANCELED') return 'bad';
  return '';
}

export default function HomePage() {
  const intl = useIntl();
  const router = useRouter();
  const dispatch = useDispatch();
  const inputRef = useRef(null);
  const canvasRef = useRef(null);
  const [file, setFile] = useState(null);
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(2);
  const [totalPages, setTotalPages] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [pending, setPending] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');

  const text = (id, fallback) => intl.messages[id] || fallback;

  useEffect(() => {
    const apply = () => {
      const nextSize = pageSizeForWidth(window.innerWidth);
      setPageSize((current) => {
        if (current !== nextSize) setPage(1);
        return nextSize;
      });
    };
    apply();
    window.addEventListener('resize', apply);
    return () => window.removeEventListener('resize', apply);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoaded(false);
    getBySearch(pageSize, { column: '-created_at' }, page, '')
      .then((response) => {
        if (cancelled) return;
        const data = response.data || {};
        const nextItems = data.items || [];
        const size = Number(data.page_size) || pageSize;
        const total = Number(data.total);
        setItems(nextItems);
        setTotalPages(Number.isFinite(total) ? Math.max(1, Math.ceil(total / size)) : (nextItems.length < size ? page : page + 1));
      })
      .catch(() => {
        if (!cancelled) setItems([]);
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, [page, pageSize]);

  useEffect(() => {
    drawPreview(canvasRef.current, file?.dataURL);
  }, [file]);

  async function acceptFile(selected) {
    if (!selected) return;
    setError('');
    try {
      setFile(await previewFile(selected));
    } catch (previewError) {
      setFile(null);
      setError(text('home.upload-failed', 'Upload failed'));
    }
  }

  async function onFile(event) {
    const selected = event.target.files && event.target.files[0];
    event.target.value = '';
    await acceptFile(selected);
  }

  function onDrop(event) {
    event.preventDefault();
    setDragOver(false);
    const selected = event.dataTransfer.files && event.dataTransfer.files[0];
    acceptFile(selected);
  }

  async function continueUpload() {
    if (!file) return;
    setPending(true);
    setError('');
    try {
      let src = file.dataURL;
      if (!isAcceptedFileType(file.type)) {
        const converted = await convertImage(file.dataURL);
        src = converted.data?.data?.src || src;
      }
      const objectImage = { ...workArea.objects[0], src, width: file.width };
      dispatch({ type: 'RESET' });
      dispatch({ type: 'FROM_HOME', fromHome: true });
      dispatch({ type: 'WORK_AREA', workArea: { ...workArea, objects: [objectImage] } });
      dispatch({
        type: 'IMAGE_METAFASE',
        imageMetafase: { name: file.name, width: file.width, size: file.size, type: file.type, id: null },
      });
      router.push('/analysis/editor');
    } catch (uploadError) {
      setError(uploadError?.response?.data?.message || text('home.upload-failed', 'Upload failed'));
    } finally {
      setPending(false);
    }
  }

  function openPicker() {
    if (inputRef.current) inputRef.current.click();
  }

  return (
    <main className="science-screen">
      <section className="card upload-panel">
        <div className="panel-title">
          <Upload size={18} />
          <div>
            <h1>{text('home.upload-title', 'Upload Metaphase Image')}</h1>
            <p className="muted">{text('portal.upload-image', 'Chromosomal analysis. Upload a file to continue.')}</p>
          </div>
        </div>
        <div
          className={`dropzone ${dragOver ? 'is-over' : ''}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
        >
          <input
            ref={inputRef}
            className="file-input"
            type="file"
            accept="image/*,.tif,.tiff,.png,.jpg,.jpeg"
            onChange={onFile}
          />
          {!file && (
            <>
              <ImagePlus size={28} />
              <strong>{text('home.drag-title', 'Drag and drop your image')}</strong>
              <span className="muted">{text('home.file-types', 'PNG, JPG, TIFF')}</span>
              <button type="button" className="btn" onClick={openPicker}>
                {text('home.choose-file', 'Choose File')}
              </button>
            </>
          )}
          {file && (
            <button type="button" className="preview-button" onClick={openPicker}>
              <canvas ref={canvasRef} className="preview-canvas" />
            </button>
          )}
        </div>
        <div className="upload-actions">
          {file && <span className="muted">{file.name}</span>}
          <button className="btn" type="button" disabled={!file || pending} onClick={continueUpload}>
            {text('portal.button-upload', 'Continue')}
          </button>
        </div>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="analysis-slider">
        <div className="section-head">
          <h2>{text('carousel.title-folder', 'Last updated metaphases')}</h2>
          <div className="pager">
            <button type="button" className="btn ghost" onClick={() => router.push('/analysis/list-kariotype')}>
              {text('home.view-all', 'View all')}
              <ArrowRight size={16} />
            </button>
            <button type="button" className="btn ghost" aria-label={text('pages.previous', 'Previous')} disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>
              <ChevronLeft size={16} />
            </button>
            <span>{page}/{totalPages}</span>
            <button type="button" className="btn ghost" aria-label={text('pages.next', 'Next')} disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        {loaded && items.length === 0 && <p className="muted">{text('portal.no-items', 'No analyses created yet!')}</p>}
        {items.length > 0 && (
          <div className="meta-grid">
            {items.map((item) => {
              const id = item.id || item._id;
              const statusKey = STATUS_KEYS[item.status];
              return (
                <button key={id} type="button" className="meta-card" onClick={() => router.push(`/analysis/editor?e=${id}`)}>
                  <span className="meta-thumb">
                    {item.base64 ? <img src={item.base64} alt="" /> : <Microscope size={28} />}
                  </span>
                  <strong>{item.name}</strong>
                  {item.status && (
                    <span className={`status-badge ${statusTone(item.status)}`}>
                      {statusKey ? text(statusKey, item.status) : item.status}
                    </span>
                  )}
                  {item.modified_at && (
                    <span className="muted">{new Date(item.modified_at).toLocaleString()}</span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
