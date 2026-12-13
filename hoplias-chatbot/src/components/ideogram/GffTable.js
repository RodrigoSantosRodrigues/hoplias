import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';
import { Trash2 } from 'lucide-react';
import { ideogram } from '../../services/kariogram-service';
import {
  GFF_COLORS,
  formatMeasure,
  parseDataFile,
  parseTextGff,
  serializeTextGff,
} from './parseDataFile';

export { GFF_COLORS, formatMeasure, parseDataFile, parseTextGff, serializeTextGff };

const FIELDS = [
  { key: 'chrom', label: 'ideogram.column.chrom' },
  { key: 'chromStart', label: 'ideogram.column.start' },
  { key: 'chromEnd', label: 'ideogram.column.end' },
  { key: 'type', label: 'ideogram.column.type' },
  { key: 'color', label: 'ideogram.column.color' },
];

function complete(rows) {
  return rows.length > 0 && rows.every((row) => {
    const start = Number(row.chromStart);
    const end = Number(row.chromEnd);
    return row.chrom && row.chromStart !== '' && row.chromEnd !== '' && end > start && row.type && row.color;
  });
}

function typeKind(type) {
  const value = String(type || '').toLowerCase();
  if (value.includes('centrom')) return 'centromere';
  if (value === 'marker') return 'marker';
  return 'other';
}

function rowHasContent(row) {
  return Boolean(row.chrom || (row.chromStart && row.chromStart !== '0') || (row.chromEnd && row.chromEnd !== '0') || (row.type && row.type !== 'marker'));
}

export default function GffTable({
  text,
  recordId,
  onLoading,
  onCytogenetic,
  onCytogenomic,
  onError,
}) {
  const intl = useIntl();
  const dispatch = useDispatch();
  const [rows, setRows] = useState(() => parseTextGff(text));
  const [edit, setEdit] = useState(null);
  const timer = useRef(null);
  const incoming = useRef(text || '');
  const cancelRef = useRef(false);
  const fileRef = useRef(null);
  const textOf = (id, fallback) => intl.messages[id] || fallback;

  useEffect(() => {
    incoming.current = text || '';
    setRows(parseTextGff(text));
    setEdit(null);
  }, [recordId]);

  useEffect(() => {
    if ((text || '') === incoming.current) return;
    incoming.current = text || '';
    setRows(parseTextGff(text));
  }, [text]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function schedule(nextRows) {
    const serialized = serializeTextGff(nextRows);
    incoming.current = serialized;
    dispatch({ type: 'UPDATE_TEXT', payload: { text: serialized, text_converted: serialized } });
    if (timer.current) clearTimeout(timer.current);
    if (!complete(nextRows)) return;
    timer.current = setTimeout(() => {
      onLoading(true);
      ideogram(
        recordId,
        serialized,
        () => onLoading(false),
        (plot) => onCytogenetic(plot),
        (plot) => onCytogenomic(plot),
        (message) => onError(message),
        dispatch,
      );
    }, 400);
  }

  function commit(index, field, value) {
    const nextValue = field === 'chromStart' || field === 'chromEnd' ? formatMeasure(value) : value;
    const next = rows.map((row, rowIndex) => (rowIndex === index ? { ...row, [field]: nextValue } : row));
    setRows(next);
    setEdit(null);
    schedule(next);
  }

  function addRow() {
    setRows([...rows, { chrom: '', chromStart: '0', chromEnd: '0', type: 'marker', color: 'gray' }]);
  }

  function importFile(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const next = parseDataFile(String(reader.result || ''));
      if (!next.length) {
        onError(textOf('ideogram.import-empty', 'No chromosome rows found in this file.'));
        return;
      }
      setRows(next);
      setEdit(null);
      schedule(next);
    };
    reader.readAsText(file);
  }

  function removeRow(index) {
    const row = rows[index];
    if (row && rowHasContent(row) && !window.confirm(textOf('ideogram.remove-confirm', 'Remove this row?'))) return;
    const next = rows.filter((_, rowIndex) => rowIndex !== index);
    setRows(next);
    setEdit(null);
    schedule(next);
  }

  const chromosomes = new Set(rows.map((row) => row.chrom).filter(Boolean)).size;

  return (
    <div>
      <div className="gff-stats">
        <div className="stat-tile">
          <small className="muted">{textOf('ideogram.chromosomes', 'Chromosomes')}</small>
          <span>{chromosomes}</span>
        </div>
        <div className="stat-tile">
          <small className="muted">{textOf('ideogram.segments', 'Segments')}</small>
          <span>{rows.length}</span>
        </div>
        <div className="stat-tile">
          <small className="muted">{textOf('ideogram.unit', 'Unit')}</small>
          <span className="unit-value">{textOf('ideogram.label-format-dec', 'μm')}</span>
        </div>
      </div>
      <div className="gff-toolbar">
        <input
          ref={fileRef}
          type="file"
          accept=".txt,.tsv,.csv,.gff,.bed,text/plain"
          hidden
          onChange={importFile}
        />
        <button type="button" className="btn ghost" onClick={() => fileRef.current && fileRef.current.click()}>
          {textOf('ideogram.import-data', 'Import data')}
        </button>
        <button type="button" className="btn" onClick={addRow}>
          {textOf('ideogram.add-row', 'Add row')}
        </button>
      </div>
      <div className="gff-scroll">
        <table className="gff-table">
          <thead>
            <tr>
              {FIELDS.map((field) => (
                <th key={field.key} className={field.key === 'chromStart' || field.key === 'chromEnd' ? 'num' : undefined}>
                  {textOf(field.label, field.key)}
                </th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={`${row.chrom}-${row.chromStart}-${index}`}>
                {FIELDS.map((field) => {
                  const active = edit && edit.index === index && edit.field === field.key;
                  const numeric = field.key === 'chromStart' || field.key === 'chromEnd';
                  return (
                    <td
                      key={field.key}
                      className={numeric ? 'num' : undefined}
                      onClick={() => {
                        if (edit && edit.index === index && edit.field === field.key) return;
                        setEdit({ index, field: field.key, value: row[field.key] });
                      }}
                    >
                      {active ? (
                        field.key === 'color' ? (
                          <select
                            autoFocus
                            value={edit.value}
                            onChange={(event) => setEdit({ ...edit, value: event.target.value })}
                            onBlur={() => {
                              if (cancelRef.current) {
                                cancelRef.current = false;
                                return;
                              }
                              commit(index, field.key, edit.value);
                            }}
                            onKeyDown={(event) => {
                              if (event.key === 'Enter') commit(index, field.key, edit.value);
                              if (event.key === 'Escape') {
                                cancelRef.current = true;
                                setEdit(null);
                              }
                            }}
                          >
                            {(GFF_COLORS.includes(edit.value) ? GFF_COLORS : [edit.value, ...GFF_COLORS]).map((color) => (
                              <option key={color} value={color}>{color}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            autoFocus
                            inputMode={numeric ? 'decimal' : 'text'}
                            value={edit.value}
                            onChange={(event) => setEdit({ ...edit, value: event.target.value })}
                            onBlur={() => {
                              if (cancelRef.current) {
                                cancelRef.current = false;
                                return;
                              }
                              commit(index, field.key, edit.value);
                            }}
                            onKeyDown={(event) => {
                              if (event.key === 'Enter') event.currentTarget.blur();
                              if (event.key === 'Escape') {
                                cancelRef.current = true;
                                setEdit(null);
                              }
                            }}
                          />
                        )
                      ) : field.key === 'color' ? (
                        <span className="color-chip" title={row.color}>
                          <span className="color-swatch" style={{ background: row.color || 'transparent' }} />
                          <span>{row.color}</span>
                        </span>
                      ) : field.key === 'type' ? (
                        <span className={`type-badge ${typeKind(row.type)}`}>{row.type}</span>
                      ) : (
                        row[field.key]
                      )}
                    </td>
                  );
                })}
                <td>
                  <button
                    type="button"
                    className="btn icon"
                    aria-label={textOf('ideogram.remove-row', 'Remove')}
                    onClick={(event) => {
                      event.stopPropagation();
                      removeRow(index);
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
