import { getWhatsAppUrl } from '../config/siteConfig';

type Props = { message: string; label?: string; className?: string };

export default function WhatsAppButton({ message, label = 'Consultar por WhatsApp', className = '' }: Props) {
  return (
    <a className={`btn btn-wa ${className}`.trim()} href={getWhatsAppUrl(message)} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}
