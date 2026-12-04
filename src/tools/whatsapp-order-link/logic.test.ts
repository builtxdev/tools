import { describe, expect, it } from 'vitest';
import { decodeCatalog, encodeCatalog, normalizePhone, orderMessage, orderTotal, sanitize, waLink, type Catalog } from './logic';
import { makeQr } from '../../lib/qr';

describe('normalizePhone', () => {
  it.each([
    ['0771234567', '94771234567'],
    ['077 123 4567', '94771234567'],
    ['771234567', '94771234567'],
    ['+94 77 123 4567', '94771234567'],
    ['0094771234567', '94771234567'],
    ['(077) 123-4567', '94771234567'],
    ['0112345678', '94112345678'],
    ['+44 7700 900123', '447700900123'],
  ])('%s -> %s', (input, digits) => {
    const r = normalizePhone(input);
    expect(r.ok && r.digits).toBe(digits);
  });

  it('formats Sri Lankan numbers', () => {
    const r = normalizePhone('0771234567');
    expect(r.ok && r.pretty).toBe('+94 77 123 4567');
  });

  it.each(['', '07712345', '077123456789', 'call me', '+94 77 123'])('rejects %j', (input) => {
    expect(normalizePhone(input).ok).toBe(false);
  });
});

describe('waLink', () => {
  it('encodes the message', () => {
    expect(waLink('94771234567', 'Hi! 2 × cake & tea')).toBe('https://wa.me/94771234567?text=Hi!%202%20%C3%97%20cake%20%26%20tea');
    expect(waLink('94771234567')).toBe('https://wa.me/94771234567');
  });
});

const cat: Catalog = {
  n: "Amma's Kitchen",
  p: '94771234567',
  c: 'LKR',
  i: [['Chicken kottu', 1700], ['Fish buns (pack of 5)', 600], ['Birthday cake, made to order', 0]],
  m: 'Delivery in Colombo 3–7, orders before 5pm.',
  a: 1,
};

describe('catalog link', () => {
  it('round-trips through the hash', async () => {
    const hash = await encodeCatalog(cat);
    expect(hash).toMatch(/^1[A-Za-z0-9_-]+$/);
    expect(await decodeCatalog('#' + hash)).toEqual(cat);
  });

  it('keeps Sinhala and Tamil text intact', async () => {
    const si = { ...cat, n: 'අම්මාගේ කුස්සිය', i: [['இடியப்பம்', 250]] as [string, number][] };
    expect(await decodeCatalog(await encodeCatalog(si))).toEqual(si);
  });

  it('stays short enough for a scannable QR code with 20 items', async () => {
    const big: Catalog = { ...cat, i: Array.from({ length: 20 }, (_, k) => [`Menu item number ${k + 1}`, 450 + k * 50]) };
    const url = 'https://builtx.dev/order#' + (await encodeCatalog(big));
    expect(url.length).toBeLessThan(700);
    expect(makeQr(url).version).toBeLessThanOrEqual(20);
  });

  it.each(['', '#', '#2abc', '#1!!!', '#1' + 'A'.repeat(50)])('rejects broken hash %j', async (h) => {
    expect(await decodeCatalog(h)).toBeNull();
  });

  it('drops unknown fields and clips long text', () => {
    const r = sanitize({ ...cat, n: 'x'.repeat(200), evil: '<script>', i: [['a', 1]] });
    expect(r?.n.length).toBe(60);
    expect(r).not.toHaveProperty('evil');
  });

  it('rejects bad numbers and prices', () => {
    expect(sanitize({ ...cat, p: '+94 77' })).toBeNull();
    expect(sanitize({ ...cat, i: [['a', -5]] })).toBeNull();
    expect(sanitize({ ...cat, i: [['a', 'free']] })).toBeNull();
  });
});

describe('orderMessage', () => {
  it('lists items, total and customer details', () => {
    const msg = orderMessage(cat, [2, 1, 0], { name: 'Nimal', address: '12 Galle Rd, Colombo 3' });
    expect(msg).toBe([
      "Hi Amma's Kitchen! I'd like to order:",
      '',
      '2 × Chicken kottu (LKR 1,700) = LKR 3,400',
      '1 × Fish buns (pack of 5) (LKR 600) = LKR 600',
      '',
      'Total: LKR 4,000',
      '',
      'Name: Nimal',
      'Delivery address: 12 Galle Rd, Colombo 3',
    ].join('\n'));
    expect(orderTotal(cat, [2, 1, 0])).toBe(4000);
  });

  it('flags items without a price', () => {
    expect(orderMessage(cat, [1, 0, 1])).toContain('Total: LKR 1,700 + items without a listed price');
    expect(orderMessage(cat, [1, 0, 1])).toContain('1 × Birthday cake, made to order');
  });

  it('ignores negative and fractional quantities', () => {
    expect(orderTotal(cat, [-1, 1.9, 0])).toBe(600);
  });
});
