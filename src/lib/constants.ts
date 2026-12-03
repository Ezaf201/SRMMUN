export const APP_TIMEZONE =
  import.meta.env.VITE_APP_TIMEZONE || 'Asia/Kolkata';

export const OTP_POLICY = {
  length: 6,
  expirySeconds: 300,
  resendCooldownSeconds: 60,
  maxAttempts: 5,
} as const;

export const COLLEGE_ID_UPLOAD_POLICY = {
  maxSizeBytes: 5 * 1024 * 1024, // 5 MB recommended initial limit
  acceptedMimeTypes: ['image/jpeg', 'image/png'] as const,
  acceptedExtensions: ['.jpg', '.jpeg', '.png'] as const,
} as const;

export const PUBLIC_ROUTES = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Events', path: '/events' },
  { label: 'Schedule', path: '/schedule' },
  { label: 'Sponsors', path: '/sponsors' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
] as const;
