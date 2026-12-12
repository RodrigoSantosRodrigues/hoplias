'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';
import { Button } from '@/components/ui/button';
import GlideComponent from '../../../src/components/carousel/GlideComponent';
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

export default function HomePage() {
  const intl = useIntl();
  const router = useRouter();
  const dispatch = useDispatch();
  const inputRef = useRef(null);
  const canvasRef = useRef(null);
  const [file, setFile] = useState(null);
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getBySearch(8, { column: '-created_at' }, 1, '')
      .then((response) => setItems(response.data?.items || []))
      .catch(() => setItems([]))
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    drawPreview(canvasRef.current, file?.dataURL);
  }, [file]);

  async function onFile(event) {
    const selected = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!selected) return;
    setError('');
    try {
      setFile(await previewFile(selected));
    } catch (previewError) {
      setFile(null);
      setError(intl.messages['home.upload-failed'] || 'Upload failed');
    }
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
      setError(uploadError?.response?.data?.message || intl.messages['home.upload-failed'] || 'Upload failed');
    } finally {
      setPending(false);
    }
  }

  const text = (id, fallback) => intl.messages[id] || fallback;

  return (
    <main>
      <h1>{text('menu.init', 'Start')}</h1>
      <p className="muted">{text('portal.upload-image', 'Chromosomal analysis. Upload a file to continue.')}</p>
      <div className="card upload-card">
        <div className="drop">
          <input
            ref={inputRef}
            className="file-input"
            type="file"
            accept="image/*,.tif,.tiff,.png,.jpg,.jpeg"
            onChange={onFile}
          />
          {!file && (
            <Button type="button" onClick={() => inputRef.current && inputRef.current.click()}>
              {text('home.choose-file', 'Choose file')}
            </Button>
          )}
          {file && (
            <button type="button" className="preview-button" onClick={() => inputRef.current && inputRef.current.click()}>
              <canvas ref={canvasRef} className="preview-canvas" />
            </button>
          )}
          <span className="muted">{file ? file.name : text('home.drop-hint', 'PNG, JPG, TIFF and microscope images')}</span>
        </div>
        <div className="upload-actions">
          {file && (
            <Button type="button" variant="outline" onClick={() => inputRef.current && inputRef.current.click()}>
              {text('home.choose-file', 'Choose file')}
            </Button>
          )}
          <button className="btn" type="button" disabled={!file || pending} onClick={continueUpload}>
            {text('portal.button-upload', 'Continue')}
          </button>
        </div>
        {error && <p className="error">{error}</p>}
      </div>

      <section className="analysis-slider">
        <h2>{text('carousel.title-folder', 'Last updated metaphases')}</h2>
        {loaded && items.length === 0 && <p className="muted">{text('portal.no-items', 'No analyses created yet!')}</p>}
        {items.length > 0 && (
          <GlideComponent
            settings={{
              gap: 16,
              perView: 4,
              type: 'carousel',
              autoplay: 10000,
              breakpoints: {
                700: { perView: 1 },
                1100: { perView: 2 },
                1600: { perView: 3 },
              },
            }}
          >
            {items.map((item) => {
              const id = item.id || item._id;
              const statusKey = STATUS_KEYS[item.status];
              return (
                <div key={id}>
                  <button type="button" className="card analysis-card" onClick={() => router.push(`/analysis/editor?e=${id}`)}>
                    {item.base64 && <img src={item.base64} alt="" />}
                    <strong>{item.name}</strong>
                    <span className="muted">{statusKey ? text(statusKey, item.status) : item.status}</span>
                    {item.modified_at && (
                      <span className="muted">{new Date(item.modified_at).toLocaleString()}</span>
                    )}
                  </button>
                </div>
              );
            })}
          </GlideComponent>
        )}
      </section>
    </main>
  );
}
