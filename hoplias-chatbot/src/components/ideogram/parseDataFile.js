export const GFF_COLORS = [
  'gray', 'black', 'white', 'blue', 'pink', 'orange', 'red', 'green', 'gold',
  'purple', 'teal', 'silver', 'lightgray', 'darkred', 'slateblue', 'royalblue',
  'skyblue', 'lime', 'darkgreen', 'wheat', 'mediumpurple', 'darkorchid', 'lightpink',
];

const STAIN_MAP = {
  acen: { type: 'centromere', color: 'pink' },
  gneg: { type: 'marker', color: 'white' },
  gpos25: { type: 'marker', color: 'lightgray' },
  gpos50: { type: 'marker', color: 'silver' },
  gpos75: { type: 'marker', color: 'gray' },
  gpos100: { type: 'marker', color: 'black' },
  gvar: { type: 'marker', color: 'lightgray' },
  stalk: { type: 'marker', color: 'red' },
};

const HEADER_NAMES = {
  chrom: ['chrom', 'chromosome', 'chr', 'seqname'],
  start: ['chromstart', 'start', 'startbp', 'txstart'],
  end: ['chromend', 'end', 'stop', 'endbp', 'txend'],
  type: ['type', 'giestain', 'stain', 'name', 'band'],
  color: ['color', 'colour'],
};

export function formatMeasure(value) {
  const text = String(value ?? '').trim();
  if (!text) return '';
  const number = Number(text);
  if (!Number.isFinite(number)) return text;
  const rounded = Math.round((number + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}

function isNumber(value) {
  return String(value ?? '').trim() !== '' && Number.isFinite(Number(value));
}

function splitLine(line) {
  if (line.includes('\t')) return line.split('\t').map((part) => part.trim());
  if ((line.match(/,/g) || []).length >= 4) return line.split(',').map((part) => part.trim());
  return line.split(/\s+/).map((part) => part.trim()).filter(Boolean);
}

function normalizeHeader(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function headerIndexes(parts) {
  const normalized = parts.map(normalizeHeader);
  const indexOf = (names) => normalized.findIndex((header) => names.includes(header));
  const chrom = indexOf(HEADER_NAMES.chrom);
  const start = indexOf(HEADER_NAMES.start);
  const end = indexOf(HEADER_NAMES.end);
  if (chrom < 0 || start < 0 || end < 0) return null;
  return {
    chrom,
    start,
    end,
    type: indexOf(HEADER_NAMES.type),
    color: indexOf(HEADER_NAMES.color),
  };
}

function mapTypeColor(typeRaw, colorRaw) {
  const type = String(typeRaw || '').trim();
  const color = String(colorRaw || '').trim();
  const typeKey = type.toLowerCase();
  const colorKey = color.toLowerCase();
  if (STAIN_MAP[colorKey]) return STAIN_MAP[colorKey];
  if (STAIN_MAP[typeKey]) return STAIN_MAP[typeKey];
  const knownColor = GFF_COLORS.includes(colorKey);
  if (typeKey.includes('centrom') || typeKey === 'acen') {
    return { type: 'centromere', color: knownColor ? colorKey : 'pink' };
  }
  if (knownColor) return { type: typeKey === 'marker' || !type ? 'marker' : type, color: colorKey };
  if (type) return { type, color: 'gray' };
  return { type: 'marker', color: 'gray' };
}

function rowFromParts(parts, indexes) {
  const chrom = parts[indexes.chrom];
  const start = parts[indexes.start];
  const end = parts[indexes.end];
  if (!chrom || chrom.startsWith('#') || !isNumber(start) || !isNumber(end) || Number(end) <= Number(start)) return null;
  const mapped = mapTypeColor(
    indexes.type >= 0 ? parts[indexes.type] : '',
    indexes.color >= 0 ? parts[indexes.color] : '',
  );
  return {
    chrom,
    chromStart: formatMeasure(start),
    chromEnd: formatMeasure(end),
    type: mapped.type,
    color: mapped.color,
  };
}

export function parseTextGff(text) {
  return parseDataFile(text);
}

export function parseDataFile(text) {
  const lines = String(text || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && !line.startsWith('track ') && !line.startsWith('browser '));
  if (!lines.length) return [];
  const header = headerIndexes(splitLine(lines[0]));
  const body = header ? lines.slice(1) : lines;
  const indexes = header || { chrom: 0, start: 1, end: 2, type: 3, color: 4 };
  return body
    .map((line) => splitLine(line))
    .map((parts) => (parts.length >= 3 ? rowFromParts(parts, indexes) : null))
    .filter(Boolean);
}

export function serializeTextGff(rows) {
  const header = '#chrom\tchromStart\tchromEnd\ttype\tcolor';
  const body = rows
    .map((row) => [row.chrom, formatMeasure(row.chromStart), formatMeasure(row.chromEnd), row.type, row.color].join('\t'))
    .join('\n');
  return body ? `${header}\n${body}\n` : `${header}\n`;
}
