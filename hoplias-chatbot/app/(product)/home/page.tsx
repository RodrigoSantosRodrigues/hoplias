'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';
import { convertImage, getBySearch } from '../../../src/services/kariotype-service';
import { isAcceptedFileType } from '../../../src/helpers/Utils';
import { workArea } from '../../../src/constants/defaultValues';

export default function HomePage() {
  const intl = useIntl();
  const router = useRouter();
  const dispatch = useDispatch();
  const [file, setFile] = useState(null);
  const [items, setItems] = useState([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getBySearch(8, { column: '-created_at' }, 1, '')
      .then((response) => setItems(response.data?.items || []))
      .catch(() => setItems([]));
  }, []);

  function onFile(event) {
    const selected = event.target.files && event.target.files[0];
    if (!selected) return;
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        setFile({
          name: selected.name,
          type: selected.type,
          size: selected.size,
          width: image.width,
          dataURL: reader.result,
        });
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(selected);
  }

  async function continueUpload() {
    if (!file) return;
    setPending(true);
    setError('');
    try {
      let src = file.dataURL;
      if (!isAcceptedFileType(file.type)) {
        const converted = await convertImage(file.dataURL);
        src = converted.data?.data?.src;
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
      setError(uploadError?.response?.data?.message || 'Upload failed');
    } finally {
      setPending(false);
    }
  }

  return (
    <main>
      <h1>{intl.messages['menu.init'] || 'Portal'}</h1>
      <p className="muted">{intl.messages['pages.home-upload'] || 'Chromosomal analysis. Upload a file to continue.'}</p>
      <div className="card">
        <label className="drop">
          <input type="file" accept="image/*,.tif,.tiff,.png,.jpg,.jpeg" onChange={onFile} />
          <span>{file ? file.name : 'PNG, JPG, TIFF and microscope images'}</span>
        </label>
        <div style={{ marginTop: 16 }}>
          <button className="btn" type="button" disabled={!file || pending} onClick={continueUpload}>
            {intl.messages['button.continue'] || 'Continue'}
          </button>
        </div>
        {error && <p className="error">{error}</p>}
      </div>
      <section className="grid two" style={{ marginTop: 24 }}>
        {items.map((item) => (
          <button
            key={item.id || item._id}
            type="button"
            className="card"
            onClick={() => router.push(`/analysis/editor?e=${item.id || item._id}`)}
          >
            <strong>{item.name}</strong>
            <div className="muted">{item.status}</div>
          </button>
        ))}
      </section>
    </main>
  );
}
