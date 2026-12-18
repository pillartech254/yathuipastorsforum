export function CallButton({ phone, role, className = '' }) {
  const digits = phone.replace(/\D/g, '');
  const number = digits.startsWith('0') ? `254${digits.slice(1)}` : digits;
  return (
    <a className={`call-button ${className}`.trim()} href={`tel:+${number}`} aria-label={`Call ${role} at ${phone}`}>
      <span aria-hidden="true">Call</span>
    </a>
  );
}

import Link from 'next/link';

export function ContactUsFloat() {
  return (
    <Link className="contact-float" href="/contact" aria-label="Contact us">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13Zm2 .2v.5l7 5 7-5v-.5a.5.5 0 0 0-.5-.5h-13a.5.5 0 0 0-.5.5Zm14 2.9-6.4 4.6a1 1 0 0 1-1.2 0L5 8.6v9.9a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5V8.6Z"/></svg>
      <span>Contact us</span>
    </Link>
  );
}
