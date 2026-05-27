import type { Property } from '../data/properties';
import WhatsAppButton from './WhatsAppButton';

type Props = { property: Property; onViewDetail: (id: string) => void };

export default function PropertyCard({ property, onViewDetail }: Props) {
  return (
    <article className="card property-card">
      <img src={property.image} alt={property.title} />
      <div className="property-body">
        <span className="pill">{property.operation.toUpperCase()}</span>
        <h3>{property.title}</h3>
        <p className="price">{property.currency} {property.price.toLocaleString('es-AR')}</p>
        <p>{property.location} · {property.areaM2} m²</p>
        {(property.bedrooms || property.bathrooms) && <p>{property.bedrooms ?? '-'} dorm · {property.bathrooms ?? '-'} baños</p>}
        <div className="actions">
          <button className="btn btn-secondary" onClick={() => onViewDetail(property.id)}>Ver detalle</button>
          <WhatsAppButton message={property.whatsappMessage} label="Consultar" />
        </div>
      </div>
    </article>
  );
}
