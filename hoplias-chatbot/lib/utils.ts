import type {
  CoreAssistantMessage,
  CoreToolMessage,
  UIMessage,
  UIMessagePart,
} from 'ai';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { DBMessage, Document } from '@/lib/db/schema';
import { ChatSDKError, type ErrorCode } from './errors';
import type { ChatMessage, ChatTools, CustomUIDataTypes } from './types';
import { formatISO } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function authHeaders(): HeadersInit {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem('data_user');
    const user = raw ? JSON.parse(raw) : null;
    return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
  } catch {
    return {};
  }
}

export const fetcher = async (url: string) => {
  const response = await fetch(url, { headers: authHeaders() });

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
    const headers = new Headers(init?.headers);
    const auth = authHeaders() as Record<string, string>;
    if (auth.Authorization && !headers.has('Authorization')) {
      headers.set('Authorization', auth.Authorization);
    }
    const response = await fetch(input, { ...init, headers });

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
