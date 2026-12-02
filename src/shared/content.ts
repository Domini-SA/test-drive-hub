/*
 * Todo o texto do site (en-US, regra do projeto: copy em inglês, USD, só cartão).
 * Itens que o Figma marca como HIPÓTESE / A CONFIRMAR receberam valores fictícios com tom final.
 * Procure por "FICTÍCIO" para revisar antes de publicar.
 */

export const PRICE = 'US$ 57'; // FICTÍCIO — preço 3× ainda a confirmar pelo cliente
export const PRICE_SHORT = '$57';
export const PRICE_CENTS = 'US$ 57.00';
export const PRODUCT = "Test Drive & Buy Smart — The Car Buyer's Playbook"; // FICTÍCIO — título proposto
export const PRODUCT_SHORT = 'Test Drive & Buy Smart';
export const CONTACT = 'support@testdrivehub.net'; // FICTÍCIO — e-mail de suporte
export const REFUND_DAYS = 14; // FICTÍCIO — reembolso proposto
export const SISTER_SITE = 'https://motorpage.net';
export const REV_DATE = '10/31/26';

/** Uma fala de roteiro: personagem + texto. "you" ganha marca-texto. */
export type Line = { who: 'salesperson' | 'you'; text: string };
export type Scene = { rev: string; page: string; slug: string; action: string; lines: Line[] };

export const nav = {
  brand: 'TestDriveHub',
  links: [
    { href: '#inside', label: 'Inside' },
    { href: '#script', label: 'Read a script' },
    { href: '#faq', label: 'FAQ' },
  ],
  cta: `Get it — ${PRICE_SHORT}`,
  ctaShort: PRICE_SHORT,
  skip: 'Skip to content',
};

export const cta = `Get the playbook — ${PRICE}`;

export const hero = {
  eyebrow: 'Scene 12 — The sales desk',
  title: ['Know your lines', 'before you walk in.'],
  body: 'Test Drive & Buy Smart: 25 word-for-word negotiation scripts, a 40-point test drive checklist and an out-the-door price worksheet.',
  meta: `New & used · Dealer & private seller · ${REFUND_DAYS}-day refund · Card only`,
  skip: 'Skip',
  replay: 'Replay scene',
  scene: {
    rev: `PINK REV. ${REV_DATE}`,
    page: '12.',
    slug: 'INT. DEALERSHIP – SALES DESK – DAY',
    action: 'A sheet slides across the desk. A monthly payment is circled. Twice.',
    lines: [
      { who: 'salesperson', text: 'So, what monthly payment were you hoping for?' },
      { who: 'you', text: "I'm only discussing the out-the-door price. Can you itemize it?" },
      { who: 'salesperson', text: 'Let me talk to my manager.' },
      { who: 'you', text: "Sure. I have two other quotes, and I'm happy to wait." },
    ],
  } satisfies Scene,
};

export const problem = {
  eyebrow: 'Scene 1 — The problem',
  title: 'The drive takes fifteen minutes. The desk takes the rest of the day.',
  body: 'Most buyers prepare for the car and improvise the negotiation. The playbook gives you both: what to check, and what to say.',
  before: {
    title: 'Improvising',
    items: ['Talking monthly payments', "Saying yes to add-ons you didn't ask for", 'A quick spin around the block'],
  },
  after: {
    title: 'With the playbook',
    items: ['Out-the-door price only, itemized', 'A polite no for every add-on', 'A 40-point drive with a route'],
  },
  photos: {
    drive: {
      alt: "Close-up of a driver's hands on the steering wheel during a drive",
      caption: 'The drive — 15 min.',
    },
    desk: {
      alt: 'A hand signing a contract on the signature line',
      caption: 'The desk — the rest of the day.',
    },
  },
};

export const readScript = {
  eyebrow: 'Scene 2 — Read a script',
  title: 'The whole scene, not just a tip.',
  whyLabel: 'Why it works',
  scene: {
    rev: `REV. ${REV_DATE}`,
    page: '12.',
    slug: 'INT. DEALERSHIP – SALES DESK – DAY',
    action: 'A sheet slides across the desk. A monthly payment is circled. Twice.',
    lines: [
      { who: 'salesperson', text: 'We can get you into this today at a great monthly.' },
      { who: 'you', text: "Thanks. I'm comparing out-the-door prices only. What's yours, itemized?" },
      { who: 'salesperson', text: 'That depends on the protection package.' },
      { who: 'you', text: "Please quote it without any add-ons. I'll decide on extras separately." },
      { who: 'salesperson', text: "I'll need to check with my manager." },
      { who: 'you', text: "Of course. If it's not ready today, email it to me." },
    ],
  } satisfies Scene,
  why: [
    { title: 'Monthly-payment focus', body: 'moves the talk to the total price.' },
    { title: 'Bundled add-ons', body: 'separates the car from the extras.' },
    { title: 'Time pressure', body: '"email it to me" takes the clock away.' },
  ],
};

export type Tool = { n: string; title: string; body: string; tag: string; bonus?: boolean };

export const inside = {
  eyebrow: "Scene 3 — What's inside",
  title: 'Seven tools for the drive and the desk.',
  body: 'Everything is delivered the minute you pay — read it tonight, use it on your phone tomorrow.',
  tools: [
    {
      n: '01',
      title: 'Playbook (PDF + EPUB, ~80 pp)',
      body: 'Before you go · the drive · used-car inspection · the desk · financing · signing.',
      tag: 'PDF + EPUB',
    },
    {
      n: '02',
      title: '40-point test drive checklist',
      body: 'Printable + phone version, in 4 moments.',
      tag: 'PDF + WEB',
    },
    {
      n: '03',
      title: 'Test-drive route planner',
      body: 'Cold start, highway, a safe brake test, reverse.',
      tag: 'PDF',
    },
    {
      n: '04',
      title: '25 negotiation scripts',
      body: 'Dealer, private seller, phone, email — and walking away.',
      tag: 'PDF',
    },
    {
      n: '05',
      title: 'Out-the-door price worksheet',
      body: 'Price, fees, taxes, trade-in, add-ons — compare offers side by side.',
      tag: 'SHEETS + XLSX',
    },
    {
      n: '06',
      title: 'Fees & add-ons decoder',
      body: 'What each line means and what to ask (varies by state).',
      tag: 'PDF',
    },
    {
      n: '07',
      title: 'Financing prep checklist',
      body: 'Pre-approval, what to bring, questions about rate and term.',
      tag: 'PDF',
    },
    // FICTÍCIO — áudio ainda a produzir; descrito como entregue.
    {
      n: '+',
      title: '25-min audio role-play',
      body: 'The scripts performed by two voices, to rehearse in the car.',
      tag: 'AUDIO',
      bonus: true,
    },
    {
      n: '+',
      title: '12 months of updates',
      body: 'New scripts and revisions, straight to your library.',
      tag: 'UPDATES',
      bonus: true,
    },
  ] satisfies Tool[],
};

/** Checklist de 40 pontos em 4 momentos — o trecho da home usa os 3 primeiros de cada. */
export const checklist = {
  eyebrow: 'Scene 4 — The drive',
  title: 'From the 40-point checklist (excerpt).',
  photos: {
    tires: { alt: 'Close-up of a car tire tread', caption: 'Before you start — tread & match.' },
    cabin: {
      alt: 'Driver on a test drive, one hand on the wheel and one on the dashboard controls',
      caption: 'Inside — every button, every window.',
    },
  },
  moments: [
    {
      id: 'before',
      title: 'Before you start',
      items: [
        'Cold start: any smoke?',
        'Warning lights clear',
        'Tires: tread & match',
        'Panel gaps & paint',
        'Run a history report first',
        'VIN matches the paperwork',
        'Fluids: level and color',
        'Glass: chips and cracks',
        'Lights, signals, wipers',
        'Spare tire and jack present',
      ],
    },
    {
      id: 'inside',
      title: 'Inside',
      items: [
        'Every button, every window',
        'A/C cold, heat hot',
        'Smells: damp, smoke',
        'Seat & mirror fit',
        'Seat belts latch and retract',
        'Infotainment and phone pairing',
        'Odometer matches the listing',
        'Trunk: dry, no rust',
        'Headliner and carpets: no stains',
        'Rear seats fold as described',
      ],
    },
    {
      id: 'road',
      title: 'On the road',
      items: [
        'Straight line, hands light',
        'Brakes: no pull, no pulse',
        'Highway merge & noise',
        'Reverse & parking',
        'Shifts smooth, no slipping',
        'No clunks over bumps',
        'Steering: no play at center',
        'Cruise control holds speed',
        'Engine temp stays steady',
        'Test brakes only where it is safe',
      ],
    },
    {
      id: 'after',
      title: 'After the drive',
      items: [
        'Leaks under the car',
        'Ask for records',
        'Out-the-door price only',
        'Walk away if rushed',
        'Ask for the itemized sheet',
        'Independent inspection (used)',
        'Photo the window sticker',
        'Note every promise in writing',
        'Compare with your two quotes',
        'Sleep on it — offers keep',
      ],
    },
  ],
};

export const audience = {
  eyebrow: 'Scene 5 — Is it for you?',
  title: 'For buyers who hate the desk.',
  yes: {
    title: 'Yes, if you…',
    items: [
      'are buying new or used in the US',
      'feel pressured at dealerships',
      'are buying from a private seller',
      'want exact words, not theory',
    ],
  },
  no: {
    title: 'Not for you if you…',
    items: [
      'negotiate for a living',
      'want legal or financing advice',
      'expect a guaranteed discount',
      'are leasing a fleet',
    ],
  },
};

// FICTÍCIO — autor ainda não definido pelo cliente (ideal: ex-vendedor). Nome, bio e cargo são placeholders de tom final.
export const author = {
  eyebrow: 'Scene 6 — Who wrote it',
  name: 'Daniel Reyes',
  role: 'Former sales manager · 11 years on the desk',
  bio: [
    'Daniel spent eleven years on both sides of the sales desk — first selling, then managing the finance office of a mid-size dealership group.',
    'He wrote the playbook he wished his own family had: calm, specific and on your side. No tricks, no war on salespeople — just preparation.',
  ],
  line: { who: 'you', text: "I'm happy to wait. Please email me the itemized sheet." } satisfies Line,
};

export const pricing = {
  eyebrow: 'Scene 7 — The playbook',
  title: 'One price. Both scenes covered.',
  tagLabel: 'Playbook + scripts + worksheet',
  tagSub: `Card only · instant download · ${REFUND_DAYS}-day refund`,
  items: [
    'Playbook + 7 tools',
    '25 word-for-word scripts',
    '25-min audio role-play',
    `${REFUND_DAYS}-day refund, no questions asked`,
  ],
  note: 'Secure checkout by 2thx. Card only. Prices in USD; sales tax may apply in your state.',
};

export const faq = {
  eyebrow: 'Scene 8 — FAQ',
  title: 'Before you walk in.',
  items: [
    {
      q: 'Does it work for used cars and private sellers?',
      a: 'Yes. There are separate checklists and scripts for dealers, private sellers, phone and email.',
    },
    {
      q: 'Is it useful for new cars?',
      a: 'Yes. The test drive matters less on a new car, but the desk matters more — the out-the-door script, the add-ons decoder and the financing prep are built for new-car offers.',
    },
    {
      q: 'Is this legal or financial advice?',
      a: 'No. It is a preparation guide. Fees, taxes and rules vary by state — always ask for an itemized sheet and read what you sign.',
    },
    {
      q: 'Will the salesperson be offended?',
      a: 'Not by these scripts. They are short, polite and specific. Salespeople deal with prepared buyers every day; clear questions usually make the visit faster.',
    },
    {
      q: 'Can I use it on my phone at the dealership?',
      a: 'Yes. The checklist has a phone version that works offline and remembers what you checked. The scripts are formatted for one-hand reading.',
    },
    {
      q: 'How do I get access?',
      a: `Right after payment you get an email with a sign-in link to your library. It works on any device. Lost it? Sign in with the same email or write to ${CONTACT}.`,
    },
  ],
};

export const finalCta = { title: 'Walk in with your lines.' };

export const footer = {
  legal: [
    { href: '/terms', label: 'Terms' },
    { href: '/privacy', label: 'Privacy' },
    { href: '/refund', label: 'Refund policy' },
  ],
  contact: `Contact: ${CONTACT}`,
  disclaimer: 'Not legal or financial advice. Fees, taxes and rules vary by state — ask for an itemized sheet.',
  sister: 'Selling your old car instead of trading it in? → motorpage.net',
  copyright: '© 2026 TestDriveHub · testdrivehub.net',
};

export const stickyBar = { price: PRICE, sub: `${REFUND_DAYS}-day refund`, cta: 'Get the playbook' };

export const checkout = {
  title: '2thx · Secure checkout',
  back: '← Back to the playbook',
  steps: ['Playbook', 'Review', 'Payment', 'Done'],
  reviewTitle: '02 · Review your order',
  reviewBody:
    "You'll be redirected to the secure hosted checkout (2thx · Stripe) to pay by card. The processor sends the receipt to your email; card details never pass through this site.",
  continue: 'Continue to payment',
  edit: 'Back',
  payTitle: '03 · Payment',
  payBody: "Payment is handled on the provider's hosted page. You'll come back here for your playbook.",
  slot: 'Secure checkout · 2thx · Stripe',
  pay: `Pay ${PRICE}`,
  redirecting: 'Redirecting…',
  order: 'Order',
  included: 'Included',
  delivery: 'Delivery',
  deliveryValue: 'email · right after payment',
  total: 'Total',
  terms: ['By paying you agree to the ', 'terms of sale', ' and the ', 'refund policy', '.'],
  note: `Card only · Prices in USD · sales tax is calculated at checkout · ${REFUND_DAYS}-day refund`,
  error: 'We could not start the payment. Please try again in a moment.',
};

export const thanks = {
  line: { who: 'you', text: "Thanks. I'll take it — out the door." } satisfies Line,
  title: "You're in. Your playbook is ready.",
  steps: [
    'Check your email for the receipt and access link.',
    "Save the checklist to your phone's home screen.",
    'Read scene 12 before your next dealership visit.',
  ],
  cta: 'Open your library',
  help: `Didn't get the email? Check spam or write to ${CONTACT}.`,
  order: (ref: string) => `Order ${ref} · payment processed, receipt sent by email`,
  // Sem a referência devolvida pelo provedor não há como afirmar que houve pagamento (mesma regra do gta-vi).
  none: {
    line: { who: 'salesperson', text: "Hold on — I don't see a deal for this one." } satisfies Line,
    title: 'No order found.',
    body: 'We could not find a payment for this link. If you just paid, check your email for the receipt — or open your library with the email you used at checkout.',
    cta: 'Back to the playbook',
  },
};

export type LibraryItem = {
  n: string;
  title: string;
  sub: string;
  action: 'download' | 'open' | 'listen';
  href?: string;
};

export const access = {
  eyebrow: 'Your library',
  updated: 'Your library · Updated 2026-10-31',
  signIn: {
    title: 'Sign in with the email you used at checkout.',
    label: 'Email',
    placeholder: 'you@email.com',
    submit: 'Email me a sign-in link',
    sending: 'Sending…',
    error: 'Enter the email you used at checkout.',
    note: 'We email you a one-time link — no password to remember. It expires in 24 hours.',
  },
  sent: {
    title: 'Check your inbox.',
    body: (email: string) => `We sent a sign-in link to ${email}. Open it on this device to see your library.`,
    demo: 'Open the demo link',
    resend: 'Use a different email',
    spam: 'Nothing after a minute? Check spam or promotions.',
  },
  expired: {
    title: 'That link has expired.',
    body: 'Sign-in links work once and last 24 hours. Ask for a new one — it takes a few seconds.',
    cta: 'Email me a new link',
  },
  empty: {
    title: 'Nothing here yet.',
    body: 'If you just paid, files can take a minute to appear. Refresh, or check you signed in with the checkout email.',
    refresh: 'Refresh',
    checking: 'Checking…',
    support: 'Contact support',
  },
  library: {
    title: `${PRODUCT_SHORT} — your playbook`,
    signOut: 'Sign out',
    items: [
      { n: '01', title: 'Playbook', sub: 'PDF + EPUB · ~80 pp', action: 'download' },
      {
        n: '02',
        title: '40-point checklist (mobile)',
        sub: 'Works offline at the dealership',
        action: 'open',
        href: '/access/checklist',
      },
      { n: '03', title: '25 negotiation scripts', sub: 'PDF + mobile', action: 'open', href: '/access/scripts' },
      { n: '04', title: 'Out-the-door worksheet', sub: 'Make a copy in Sheets or download XLSX', action: 'open' },
      { n: '05', title: 'Fees & add-ons decoder', sub: 'PDF', action: 'download' },
      { n: '+', title: 'Audio role-play', sub: '25 min · MP3', action: 'listen' },
    ] satisfies LibraryItem[],
    actions: { download: 'Download', open: 'Open', listen: 'Listen' },
    preparing: 'Preparing…',
    ready: 'Ready ✓',
    failed: 'Download failed — retry',
    changelog: 'Changelog: v1.0 — launch, October 31, 2026.', // FICTÍCIO
  },
  checklist: {
    back: '← Your library',
    title: '40-point test drive checklist',
    saved: 'Saved on this device · works offline',
    progress: (n: number, total: number) => `${n} of ${total} checked`,
    reset: 'Reset checklist',
    resetDone: 'Checklist cleared.',
  },
  scripts: {
    back: '← Your library',
    title: '25 negotiation scripts',
    sub: 'Three of the 25, as they appear on your phone. Your lines are highlighted.',
  },
};

/** Cenas extras para a página de scripts da biblioteca (amostra do produto). */
export const libraryScenes: Scene[] = [
  readScript.scene,
  {
    rev: `BLUE REV. ${REV_DATE}`,
    page: '14.',
    slug: 'INT. FINANCE OFFICE – DAY',
    action: 'A laminated menu of protection plans. Three columns, one already checked.',
    lines: [
      { who: 'salesperson', text: 'Most of our buyers go with the platinum package.' },
      { who: 'you', text: "Thanks — I'd like the price without any of these, please." },
      { who: 'salesperson', text: 'It only adds a few dollars a month.' },
      { who: 'you', text: "I'm only looking at the total. If I want one later, I'll ask." },
    ],
  },
  {
    rev: `PINK REV. ${REV_DATE}`,
    page: '21.',
    slug: 'EXT. PRIVATE SELLER DRIVEWAY – DAY',
    action: 'The seller tosses you the keys. The engine is already warm.',
    lines: [
      { who: 'salesperson', text: 'Ran it this morning so it would be ready for you.' },
      { who: 'you', text: "Appreciate it. Could we let it cool and do a cold start? I'll wait." },
      { who: 'salesperson', text: 'Sure… I guess.' },
      { who: 'you', text: 'And I will need the title and the service records before we talk price.' },
    ],
  },
];

export const notFound = {
  line: { who: 'salesperson', text: "Sorry — we don't have that one on the lot." } satisfies Line,
  title: "That page isn't on the lot.",
  cta: 'Back to the playbook',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

// FICTÍCIO — textos legais-modelo; revisão jurídica fica fora do escopo (08).
export const legal: Record<string, LegalDoc> = {
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: 'Last updated October 31, 2026',
    sections: [
      {
        h: 'What you are buying',
        p: `${PRODUCT} is a digital product: a guide, checklists, scripts, a worksheet and an audio file, delivered through your online library.`,
      },
      {
        h: 'Personal license',
        p: 'Your purchase gives you a personal, non-transferable license. You may print and copy the materials for your own car purchases, but not resell or republish them.',
      },
      {
        h: 'Not advice',
        p: 'The playbook is educational. It is not legal, financial or tax advice. Fees, taxes, disclosures and consumer rules vary by state; always read what you sign.',
      },
      {
        h: 'No guaranteed outcome',
        p: 'We do not promise a discount or a specific price. The scripts help you ask clear questions; the result depends on the car, the seller and the market.',
      },
      {
        h: 'Payments',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      { h: 'Contact', p: `Questions about these terms: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: 'Last updated October 31, 2026',
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and name, to deliver the playbook and send your receipt. Card details are handled entirely by our payment processor, 2thx.',
      },
      {
        h: 'Analytics without cookies',
        p: 'We measure page views and clicks on the buy button with privacy-friendly analytics that do not use cookies or track you across sites.',
      },
      {
        h: 'Your checklist stays on your phone',
        p: 'The mobile checklist saves your progress only on your device. We never see which items you checked.',
      },
      {
        h: 'Emails',
        p: 'We send your sign-in links, receipt and product updates. No newsletters unless you opt in. Every email has an unsubscribe link.',
      },
      { h: 'Your rights', p: `You can ask for a copy of your data or for its deletion at any time: ${CONTACT}.` },
    ],
  },
  '/refund': {
    eyebrow: 'Refund policy',
    title: `${REFUND_DAYS}-day refund, no questions asked`,
    updated: 'Last updated October 31, 2026',
    sections: [
      {
        h: 'How it works',
        p: `If the playbook isn't for you, email ${CONTACT} within ${REFUND_DAYS} days of purchase with the email you used at checkout.`,
      },
      { h: 'No forms, no interview', p: "We don't ask why. You'll get a confirmation within two business days." },
      {
        h: 'Back to your card',
        p: 'The refund goes back to the same card. Depending on your bank, it can take 5–10 business days to appear.',
      },
      { h: 'Access after a refund', p: 'Your library is closed once the refund is processed.' },
    ],
  },
};
