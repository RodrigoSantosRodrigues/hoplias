import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';
import { ideogram } from '../../services/kariogram-service';

export const GFF_COLORS = [
  'gray', 'black', 'white', 'blue', 'pink', 'orange', 'red', 'green', 'gold',
  'purple', 'teal', 'silver', 'lightgray', 'darkred', 'slateblue', 'royalblue',
  'skyblue', 'lime', 'darkgreen', 'wheat', 'mediumpurple', 'darkorchid', 'lightpink',
];

const FIELDS = [
  { key: 'chrom', label: 'ideogram.column.chrom' },
  { key: 'chromStart', label: 'ideogram.column.start' },
  { key: 'chromEnd', label: 'ideogram.column.end' },
  { key: 'type', label: 'ideogram.column.type' },
  { key: 'color', label: 'ideogram.column.color' },
];

export function parseTextGff(text) {
  return String(text || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split(/\s+/))
    .filter((parts) => parts.length >= 5)
    .map((parts) => ({
      chrom: parts[0],
      chromStart: parts[1],
      chromEnd: parts[2],
      type: parts[3],
      color: parts.slice(4).join(''),
    }));
}

export function serializeTextGff(rows) {
  const header = '#chrom\tchromStart\tchromEnd\ttype\tcolor';
  const body = rows
    .map((row) => [row.chrom, row.chromStart, row.chromEnd, row.type, row.color].join('\t'))
    .join('\n');
  return body ? `${header}\n${body}\n` : `${header}\n`;
}

function complete(rows) {
  return rows.length > 0 && rows.every((row) => row.chrom && row.chromStart !== '' && row.chromEnd !== '' && row.type && row.color);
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
  const textOf = (id, fallback) => intl.messages[id] || fallback;

  useEffect(() => {
    if ((text || '') === incoming.current || edit) return;
    incoming.current = text || '';
    setRows(parseTextGff(text));
  }, [text, edit]);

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

  const cancelRef = useRef(false);

  function commit(index, field, value) {
    const next = rows.map((row, rowIndex) => (rowIndex === index ? { ...row, [field]: value } : row));
    setRows(next);
    setEdit(null);
    schedule(next);
  }

  function addRow() {
    setRows([...rows, { chrom: '', chromStart: '0', chromEnd: '0', type: 'marker', color: 'gray' }]);
  }

  function removeRow(index) {
    const next = rows.filter((_, rowIndex) => rowIndex !== index);
    setRows(next);
    setEdit(null);
    schedule(next);
  }

  return (
    <div>
      <div className="upload-actions">
        <button type="button" className="btn ghost" onClick={addRow}>
          {textOf('ideogram.add-row', 'Add row')}
        </button>
      </div>
      <table className="gff-table">
        <thead>
          <tr>
            {FIELDS.map((field) => (
              <th key={field.key}>{textOf(field.label, field.key)}</th>
            ))}
            <th />
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${row.chrom}-${index}`}>
              {FIELDS.map((field) => {
                const active = edit && edit.index === index && edit.field === field.key;
                return (
                  <td key={field.key} onClick={() => setEdit({ index, field: field.key, value: row[field.key] })}>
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
                          { (GFF_COLORS.includes(edit.value) ? GFF_COLORS : [edit.value, ...GFF_COLORS]).map((color) => (
                            <option key={color} value={color}>{color}</option>
                          ))}
                        </select>
                      ) : (
                        <input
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
                            if (event.key === 'Enter') event.currentTarget.blur();
                            if (event.key === 'Escape') {
                              cancelRef.current = true;
                              setEdit(null);
                            }
                          }}
                        />
                      )
                    ) : (
                      row[field.key]
                    )}
                  </td>
                );
              })}
              <td>
                <button type="button" className="btn ghost" onClick={() => removeRow(index)}>
                  {textOf('ideogram.remove-row', 'Remove')}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
