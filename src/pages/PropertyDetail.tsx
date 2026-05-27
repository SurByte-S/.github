import { properties } from '../data/properties';
import WhatsAppButton from '../components/WhatsAppButton';

export default function PropertyDetail({ propertyId }: { propertyId: string }) {
  const property = properties.find(p => p.id === propertyId);
  if (!property) return <p>Propiedad no encontrada.</p>;
  const message = `Hola, vi en la web la propiedad ${property.title} ubicada en ${property.location}. Quisiera recibir más información.`;
  return <section><h1>{property.title}</h1><p className="price">{property.currency} {property.price.toLocaleString('es-AR')}</p><p>{property.location} · Estado: {property.status}</p><div className='gallery'>{property.images.map((img, i)=><img key={i} src={img} alt={`${property.title} ${i+1}`} />)}</div><p>{property.description}</p><ul>{property.features.map(f=><li key={f}>{f}</li>)}</ul><WhatsAppButton className='large' message={message} label='Consultar por esta propiedad' /></section>;
}
