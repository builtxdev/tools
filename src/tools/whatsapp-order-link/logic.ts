import { num } from '../../lib/format';

export type PhoneResult = { ok: true; digits: string; pretty: string } | { ok: false; error: string };

/**
 * Turn what people type into the digits wa.me needs (country code, no +).
 * Sri Lanka is the default: 0771234567, 771234567, +94 77 123 4567 and 0094771234567 all become 94771234567.
 */
export function normalizePhone(input: string, defaultCountry = '94'): PhoneResult {
  const raw = input.trim();
  if (!raw) return { ok: false, error: 'Enter your WhatsApp number.' };
  if (/[^\d\s+().-]/.test(raw)) return { ok: false, error: 'Use digits only, for example 077 123 4567.' };
  let d = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) {
    // already international
  } else if (d.startsWith('00')) {
    d = d.slice(2);
  } else if (d.startsWith('0')) {
    d = defaultCountry + d.slice(1);
  } else if (defaultCountry === '94' && d.length === 9) {
    d = '94' + d;
  }
  if (d.startsWith('94') && d.length !== 11) return { ok: false, error: 'A Sri Lankan number has 10 digits, like 077 123 4567.' };
  if (d.length < 8 || d.length > 15) return { ok: false, error: 'That number looks too short or too long.' };
  const pretty = d.startsWith('94') ? `+94 ${d.slice(2, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : `+${d}`;
  return { ok: true, digits: d, pretty };
}

/** wa.me click-to-chat link, optionally with a pre-filled message. */
export function waLink(digits: string, text?: string): string {
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/** What the shop publishes. Kept small so it fits in a link and a scannable QR code. */
export interface Catalog {
  /** business name */
  n: string;
  /** WhatsApp number, digits with country code */
  p: string;
  /** currency label shown before prices */
  c: string;
  /** items: [name, price]; price 0 means "price on request" */
  i: [string, number][];
  /** note shown to customers (delivery area, hours) */
  m?: string;
  /** ask for a delivery address */
  a?: 1;
}

export const LIMITS = { name: 60, item: 60, items: 30, note: 160, currency: 5, price: 10_000_000 };

const b64url = (bytes: Uint8Array) => {
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromB64url = (s: string) => {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
};

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(stream));
  return new Uint8Array(await out.arrayBuffer());
}

/** Catalog -> compact string for the URL hash ("1" + deflated JSON, base64url). The hash never reaches a server. */
export async function encodeCatalog(cat: Catalog): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(cat));
  return '1' + b64url(await pipe(json, new CompressionStream('deflate-raw')));
}

/** Reverse of encodeCatalog. Returns null for anything that isn't a valid, sane catalog. */
export async function decodeCatalog(hash: string): Promise<Catalog | null> {
  try {
    const s = hash.replace(/^#/, '');
    if (!s.startsWith('1') || s.length > 4000) return null;
    const json = new TextDecoder().decode(await pipe(fromB64url(s.slice(1)), new DecompressionStream('deflate-raw')));
    return sanitize(JSON.parse(json));
  } catch {
    return null;
  }
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** Only keep the fields we know, clipped to their limits. Anything odd makes the whole link invalid. */
export function sanitize(v: unknown): Catalog | null {
  if (!v || typeof v !== 'object') return null;
  const o = v as Record<string, unknown>;
  const n = str(o.n, LIMITS.name);
  const p = typeof o.p === 'string' && /^\d{8,15}$/.test(o.p) ? o.p : '';
  if (!n || !p || !Array.isArray(o.i)) return null;
  const items: [string, number][] = [];
  for (const it of o.i.slice(0, LIMITS.items)) {
    if (!Array.isArray(it)) return null;
    const name = str(it[0], LIMITS.item);
    const price = Number(it[1]);
    if (!name || !Number.isFinite(price) || price < 0 || price > LIMITS.price) return null;
    items.push([name, Math.round(price * 100) / 100]);
  }
  const cat: Catalog = { n, p, c: str(o.c, LIMITS.currency) || 'LKR', i: items };
  const m = str(o.m, LIMITS.note);
  if (m) cat.m = m;
  if (o.a === 1) cat.a = 1;
  return cat;
}

export interface Customer { name?: string; address?: string; note?: string }

/** The WhatsApp message a customer sends. Lines stay short so they read well on a phone. */
export function orderMessage(cat: Catalog, qty: number[], customer: Customer = {}): string {
  const lines: string[] = [`Hi ${cat.n}! I'd like to order:`, ''];
  let total = 0;
  let unpriced = false;
  cat.i.forEach(([name, price], k) => {
    const q = Math.max(0, Math.floor(qty[k] || 0));
    if (!q) return;
    if (price > 0) {
      total += price * q;
      lines.push(`${q} × ${name} (${cat.c} ${num(price)}) = ${cat.c} ${num(price * q)}`);
    } else {
      unpriced = true;
      lines.push(`${q} × ${name}`);
    }
  });
  if (total > 0) lines.push('', `Total: ${cat.c} ${num(total)}${unpriced ? ' + items without a listed price' : ''}`);
  const extra: string[] = [];
  if (customer.name?.trim()) extra.push(`Name: ${customer.name.trim()}`);
  if (customer.address?.trim()) extra.push(`Delivery address: ${customer.address.trim()}`);
  if (customer.note?.trim()) extra.push(`Note: ${customer.note.trim()}`);
  if (extra.length) lines.push('', ...extra);
  return lines.join('\n');
}

/** Total of the priced items in an order. */
export const orderTotal = (cat: Catalog, qty: number[]) =>
  cat.i.reduce((sum, [, price], k) => sum + price * Math.max(0, Math.floor(qty[k] || 0)), 0);
