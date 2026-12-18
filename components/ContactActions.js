export function CallButton({ phone, role, className = '' }) {
  const digits = phone.replace(/\D/g, '');
  const number = digits.startsWith('0') ? `254${digits.slice(1)}` : digits;
  return (
    <a className={`call-button ${className}`.trim()} href={`tel:+${number}`} aria-label={`Call ${role} at ${phone}`}>
      <span aria-hidden="true">Call</span>
    </a>
  );
}

export function WhatsAppContact() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/254711218498?text=Hello%2C%20I%20would%20like%20to%20contact%20the%20Yathui%20Pastors%27%20Forum."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with the Chairperson on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.5 12.5 0 0 0 5.3 22.1L3.7 28l6.1-1.6A12.5 12.5 0 1 0 16 3.2Zm0 22.7a10.1 10.1 0 0 1-5.2-1.4l-.4-.2-3.6 1 1-3.5-.3-.5a10.1 10.1 0 1 1 8.5 4.6Zm5.6-7.6c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.4.2-.7.1-.3-.1-1.2-.4-2.4-1.5-.9-.8-1.5-1.7-1.7-2-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.3s1 2.7 1.1 2.9c.1.2 2 3.1 4.8 4.3 1.8.8 2.5.9 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.6-.4Z"/></svg>
      <span>WhatsApp the Chairperson</span>
    </a>
  );
}
