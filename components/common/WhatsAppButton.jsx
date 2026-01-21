import site from 'configs/site';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';

function toWaLink(phone, text) {
  if (!phone) return null;
  const digits = String(phone).replace(/[^0-9]/g, '');
  const encoded = encodeURIComponent(text || '');
  return `https://wa.me/${digits}${encoded ? `?text=${encoded}` : ''}`;
}

export default function WhatsAppButton() {
  if (!site.whatsapp?.enabled || !site.whatsapp?.phone) return null;
  const href = toWaLink(site.whatsapp.phone, site.whatsapp.defaultMessage);

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400"
    >
      <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
    </Link>
  );
}
