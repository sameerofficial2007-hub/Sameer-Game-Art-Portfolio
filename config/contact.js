import { text, surface, heading, label } from './helpers.js';

export default {
  enabled: true,
  minHeight: 'calc(100svh - var(--nav-height))',
  surface: surface({ background: ['#31283f', '#191621'], backgroundAngle: 125 }),
  eyebrow: text('03 / SAY HELLO', { ...label, color: '#dfef91' }),
  title: text('Let’s create\nsomething great.', heading),
  description: text('Have a game project in mind? Get in touch about concept art or 3D asset texturing.', { color: '#cfc8d8', fontSize: '1.1rem' }),
  form: {
    enabled: true,
    // 'gmail' opens browser Gmail compose; 'mailto' opens the configured email app.
    // To receive submissions directly, set mode: 'endpoint' and your form service's HTTPS endpoint.
    mode: 'gmail',
    recipient: 'Sameerofficial2007@gmail.com',
    subject: 'New portfolio enquiry',
    endpoint: '',
    endpointFormat: 'json', // 'json' or 'form'; service must allow browser requests (CORS).
    timeoutMs: 15000,
    backgroundColor: '#ffffff04',
    borderColor: '#ffffff16',
    borderWidth: 1,
    borderRadius: 4,
    padding: 'clamp(1.25rem, 3vw, 2.5rem)',
    gap: '1.4rem',
    labelStyle: text('', { fontSize: '0.9rem', color: '#d9d1e2' }),
    inputStyle: text('', { fontSize: '1rem', color: '#f7f4ff', lineHeight: 1.5 }),
    input: { backgroundColor: '#18142099', borderColor: '#80768b', borderWidth: 1, borderRadius: 3, padding: '0.85rem 0.9rem', focusColor: '#dfef91', placeholderColor: '#b1a5ba' },
    fields: [
      { enabled: true, name: 'name', type: 'text', label: text('Your name'), placeholder: 'Name', required: true, autocomplete: 'name', maxLength: 120 },
      { enabled: true, name: 'phone', type: 'tel', label: text('Phone (optional)'), placeholder: '+91', required: false, autocomplete: 'tel', maxLength: 40 },
      { enabled: true, name: 'email', type: 'email', label: text('Email address'), placeholder: 'you@example.com', required: true, autocomplete: 'email', maxLength: 254, fullWidth: true },
      { enabled: true, name: 'message', type: 'textarea', label: text('Tell me about your project'), placeholder: 'Your idea starts here…', required: true, rows: 5, maxLength: 5000, fullWidth: true },
    ],
    submit: { enabled: true, label: text('Let’s connect', { fontSize: '1rem', fontWeight: 500 }), backgroundColor: '#dfef91', color: '#191621', hoverBackground: '#f0ffb6', hoverColor: '#191621', borderColor: '#dfef91', borderWidth: 1, borderRadius: 4, padding: '1rem 1.5rem' },
    note: text('Opens a draft in Gmail for you to review and send.', { fontSize: '0.85rem', color: '#c1b5ca' }),
    status: text('', { fontSize: '0.95rem', color: '#dfef91' }),
    messages: {
      gmail: 'Gmail is opening with your details filled in. Sign in if needed, then press Send to deliver your message.',
      composing: 'Your email app is opening with the details filled in. Please press Send there to deliver your message.',
      sending: 'Sending your message…',
      success: 'Thank you — your message was submitted successfully.',
      error: 'The message could not be submitted. Please try again or email me directly.',
      missingEndpoint: 'The contact form endpoint has not been configured. Please use the email link instead.',
    },
  },
};
