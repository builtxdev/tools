import type { ToolMeta } from '../../types';

export const meta: ToolMeta = {
  slug: 'whatsapp-order-link',
  name: 'WhatsApp Order Link & QR',
  h1: 'WhatsApp order link and QR code maker',
  title: 'Free WhatsApp Order Link & QR Code Maker',
  description: 'Make a WhatsApp order link, a simple order page with your prices, and a printable QR poster. Free, no sign-up, and nothing leaves your device.',
  tagline: 'A tap-to-order link, a price list page and a QR poster for your counter.',
  category: 'Business',
  icon: 'M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.3l-4.5 1.2z M9 8.8c.2 2.9 3 5.6 6 6.1l1.1-1.4-1.9-1-1 .8a5 5 0 0 1-2.4-2.4l.8-1-1-1.9z',
  keywords: ['whatsapp order link', 'whatsapp link generator', 'wa.me link', 'whatsapp qr code', 'whatsapp catalog', 'order on whatsapp', 'sri lanka small business'],
  appCategory: 'BusinessApplication',
  audience: 'For shops, home bakers, cafés, salons and anyone who takes orders on WhatsApp.',
  intro: 'Customers tap the link or scan the QR code, pick what they want, and WhatsApp opens with a neat order message ready to send to you. No app, no website and no fees.',
  steps: [
    'Enter your business name and WhatsApp number.',
    'Add the things you sell and their prices (optional, but it gives customers an order page).',
    'Copy the link for your Facebook, Instagram or WhatsApp status, or download the QR poster for your counter.',
  ],
  sections: [
    {
      heading: 'Why use an order link?',
      body: [
        'Orders that arrive as "price?" and "do you deliver?" messages take time to answer and are easy to lose in a busy chat. An order page shows your prices up front, and every order reaches you in the same format: items, quantities, total, name and address.',
        'The customer still talks to you on WhatsApp, so you can confirm, ask questions and arrange payment the way you already do.',
      ],
    },
    {
      heading: 'How the order page works',
      body: [
        'Your shop name, prices and number are packed into the link itself, after the # sign. Browsers never send that part to a server, so BuiltX never sees or stores your price list or your customers’ orders.',
        'Because the details live in the link, changing a price means making a new link and QR code. Keep this page bookmarked: your last version is saved on this device so you can edit and re-download it in seconds.',
      ],
    },
  ],
  faq: [
    { q: 'Is it really free?', a: 'Yes. There is no sign-up, no trial and no limit. BuiltX makes it as an open-source tool, and the code is on GitHub.' },
    { q: 'Do my customers need an app?', a: 'No. They only need WhatsApp. The link opens a simple web page and then WhatsApp with the order typed out.' },
    { q: 'Can I use a WhatsApp Business number or a landline?', a: 'Yes. Any number registered on WhatsApp or WhatsApp Business works, including landline numbers set up with WhatsApp Business.' },
    { q: 'Where is my information stored?', a: 'Only on your device and inside the link you share. The tool runs entirely in your browser and the page is not allowed to send data anywhere.' },
    { q: 'How many items can I add?', a: 'Up to 30. Fewer items keep the QR code easier to scan, so if you have a big menu, list your best sellers and say "ask for the full menu" in the note.' },
    { q: 'What happens if I change my prices?', a: 'Edit them here and share the new link or print the new poster. Old links keep showing the old prices, so replace them where you posted them.' },
  ],
  cta: 'bila',
  added: '2026-12-05',
  updated: '2026-12-05',
  og: {
    accent: 'Orders, straight to your WhatsApp.',
    rows: [
      { label: '2 × Chicken kottu', value: 'LKR 3,400' },
      { label: '1 × Fish buns (5)', value: 'LKR 600' },
      { label: 'Total', value: 'LKR 4,000', strong: true },
    ],
  },
  maintainers: ['iamteki'],
};
