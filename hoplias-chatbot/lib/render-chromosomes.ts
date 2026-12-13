import 'server-only';
import { createCanvas, loadImage } from 'canvas';

/**
 * Renders a base image and polygon overlays onto a canvas and returns the result as a base64 PNG string.
 *
 * @param objects - A list of fabric.js-style objects (image and polygons), allowing additional optional properties.
 * @param workareaWidth - The width of the canvas work area.
 * @param workareaHeight - The height of the canvas work area.
 * @returns Promise<string> - A PNG image rendered as a base64-encoded string.
 */
export async function renderChromosomesToCanvas(
  objects: ({
    type: 'image' | 'polygon';
    src?: string;
    points?: { x: number; y: number }[];
    top?: number;
    left?: number;
    stroke?: string;
    fill?: string;
  } & { [key: string]: any })[],
  workareaWidth: number,
  workareaHeight: number
): Promise<string> {
  const imageObj = objects.find(obj => obj.type === 'image' && obj.src);
  if (!imageObj?.src) throw new Error('Base image not found.');

  const img = await loadImage(imageObj.src);
  const canvas = createCanvas(workareaWidth, workareaHeight);
  const ctx = canvas.getContext('2d');

  ctx.drawImage(img, 0, 0);

  objects
    .filter(obj => obj.type === 'polygon' && obj.points?.length)
    .forEach(obj => {
      const offsetX = obj.left ?? 0;
      const offsetY = obj.top ?? 0;

      ctx.beginPath();
      ctx.moveTo(obj.points![0].x, obj.points![0].y);
      obj.points!.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
      ctx.closePath();

      if (obj.fill) {
        ctx.fillStyle = obj.fill;
        ctx.fill();
      }

      ctx.strokeStyle = obj.stroke || 'rgba(0,255,0,1)';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

  return canvas.toDataURL('image/png');
}
