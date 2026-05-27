import ServiceCard from '../components/ServiceCard';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';
import { siteConfig } from '../config/siteConfig';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Home({ goTo, openDetail }: { goTo: (v: string) => void; openDetail: (id: string) => void }) {
  return <>
    <section className="hero">
      <h1>Encontrá tu próxima propiedad en Malargüe</h1>
      <p>Ventas, alquileres, tasaciones y asesoramiento inmobiliario personalizado.</p>
      <div className="actions"><button className="btn" onClick={() => goTo('properties')}>Ver propiedades</button><button className="btn btn-secondary" onClick={() => goTo('valuation')}>Solicitar tasación</button><WhatsAppButton message="Hola, quiero hacer una consulta inmobiliaria." /></div>
    </section>
    <section><h2>Servicios inmobiliarios completos</h2><div className="grid">{[['Ventas','Publicación y comercialización estratégica.'],['Alquileres','Gestión integral de alquileres.'],['Tasaciones','Tasaciones inmobiliarias en Malargüe.'],['Administración de consorcios','Atención profesional y transparente.'],['Asesoramiento inmobiliario','Acompañamiento cercano en cada paso.']].map(s=><ServiceCard key={s[0]} title={s[0]} description={s[1]} />)}</div></section>
    <section><h2>Propiedades destacadas en Malargüe</h2><div className="grid properties">{properties.slice(0,2).map(p=><PropertyCard key={p.id} property={p} onViewDetail={openDetail} />)}</div></section>
    <section className="trust"><h2>Inmobiliaria en Malargüe con atención cercana</h2><p>Somos una inmobiliaria de Malargüe dedicada a acompañarte en cada paso: tasar, publicar, vender, alquilar o administrar tu propiedad con asesoramiento claro y cercano.</p></section>
    <section><h2>Contacto</h2><p><strong>{siteConfig.brandName}</strong> · {siteConfig.city}</p><p>Horario: {siteConfig.businessHours}</p><div className="actions"><WhatsAppButton message="Hola, quiero contactar a la inmobiliaria." /><a className="btn btn-secondary" href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Instagram</a><button className="btn btn-secondary" onClick={() => goTo('contact')}>Ver más contacto</button></div></section>
  </>;
}
