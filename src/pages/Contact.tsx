import WhatsAppButton from '../components/WhatsAppButton';
import { siteConfig } from '../config/siteConfig';

export default function Contact() {
  return <section><h1>Contacto inmobiliario en Malargüe</h1><p>Ubicación: {siteConfig.city}</p><p>Horario: {siteConfig.businessHours}</p><div className='actions'><WhatsAppButton message='Hola, quiero más información de sus servicios inmobiliarios.' /><a className='btn btn-secondary' href={siteConfig.instagramUrl} target='_blank' rel='noreferrer'>Instagram</a></div></section>;
}
