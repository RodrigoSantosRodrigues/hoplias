import type {
  CoreAssistantMessage,
  CoreToolMessage,
  UIMessage,
  UIMessagePart,
} from 'ai';
import { createCanvas, loadImage } from 'canvas';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { DBMessage, Document } from '@/lib/db/schema';
import { ChatSDKError, type ErrorCode } from './errors';
import type { ChatMessage, ChatTools, CustomUIDataTypes } from './types';
import { formatISO } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const fetcher = async (url: string) => {
  const response = await fetch(url);

  if (!response.ok) {
    const { code, cause } = await response.json();
    throw new ChatSDKError(code as ErrorCode, cause);
  }

  return response.json();
};

export async function fetchWithErrorHandlers(
  input: RequestInfo | URL,
  init?: RequestInit,
) {
  try {
    const response = await fetch(input, init);

    if (!response.ok) {
      const { code, cause } = await response.json();
      throw new ChatSDKError(code as ErrorCode, cause);
    }

    return response;
  } catch (error: unknown) {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      throw new ChatSDKError('offline:chat');
    }

    throw error;
  }
}

export function getLocalStorage(key: string) {
  if (typeof window !== 'undefined') {
    return JSON.parse(localStorage.getItem(key) || '[]');
  }
  return [];
}

export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

type ResponseMessageWithoutId = CoreToolMessage | CoreAssistantMessage;
type ResponseMessage = ResponseMessageWithoutId & { id: string };

export function getMostRecentUserMessage(messages: Array<UIMessage>) {
  const userMessages = messages.filter((message) => message.role === 'user');
  return userMessages.at(-1);
}

export function getDocumentTimestampByIndex(
  documents: Array<Document>,
  index: number,
) {
  if (!documents) return new Date();
  if (index > documents.length) return new Date();

  return documents[index].createdAt;
}

export function getTrailingMessageId({
  messages,
}: {
  messages: Array<ResponseMessage>;
}): string | null {
  const trailingMessage = messages.at(-1);

  if (!trailingMessage) return null;

  return trailingMessage.id;
}

export function sanitizeText(text: string) {
  return text.replace('<has_function_call>', '');
}

export function convertToUIMessages(messages: DBMessage[]): ChatMessage[] {
  return messages.map((message) => ({
    id: message.id,
    role: message.role as 'user' | 'assistant' | 'system',
    parts: message.parts as UIMessagePart<CustomUIDataTypes, ChatTools>[],
    metadata: {
      createdAt: formatISO(message.createdAt),
    },
  }));
}

export function getTextFromMessage(message: ChatMessage): string {
  return message.parts
    .filter((part) => part.type === 'text')
    .map((part) => part.text)
    .join('');
}

export function checkRenewHopliasApiServiceToken(expireIn: string | number | Date): boolean {    
  const expireDate = new Date(expireIn);
  const now = new Date();
  const thirtyMinutesInMs = 30 * 60 * 1000;

  // Check if it has expired or if there are less than 30 minutes left
  if (now >= expireDate || (expireDate.getTime() - now.getTime()) <= thirtyMinutesInMs) {
    return true;
  }

  return false;
};

/**
 * Calculates an expiration date by adding a specified number of days to the current date and time.
 * @param days - The number of days until expiration (must be a positive integer)
 * @param asISOString - Optional: If true, returns the date as an ISO 8601 string; otherwise returns a Date object
 * @returns The expiration date as a Date object or ISO string
 * @throws Error if days is not a positive integer
 */
export function calculateExpirationDate(days: number): string {
  const MILLISECONDS_PER_DAY = 86400000; // 24 * 60 * 60 * 1000
  const expirationDate = new Date(Date.now() + days * MILLISECONDS_PER_DAY);
  
  return expirationDate.toISOString();
}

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
