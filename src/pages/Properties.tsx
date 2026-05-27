import { useMemo, useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';

export default function Properties({ openDetail }: { openDetail: (id: string) => void }) {
  const [operation, setOperation] = useState<'todas'|'venta'|'alquiler'>('todas');
  const [type, setType] = useState('todas');
  const [search, setSearch] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const filtered = useMemo(()=>properties.filter(p => (operation==='todas'||p.operation===operation) && (type==='todas'||p.type===type) && (!onlyAvailable||p.status==='disponible') && `${p.title} ${p.location}`.toLowerCase().includes(search.toLowerCase())), [operation,type,onlyAvailable,search]);
  return <section><h1>Propiedades en venta y alquiler en Malargüe</h1><div className="filters"><select value={operation} onChange={e=>setOperation(e.target.value as any)}><option value='todas'>Todas</option><option value='venta'>Venta</option><option value='alquiler'>Alquiler</option></select><select value={type} onChange={e=>setType(e.target.value)}><option value='todas'>Todos los tipos</option>{['casa','departamento','terreno','local','cochera','otro'].map(t=><option key={t} value={t}>{t}</option>)}</select><input placeholder='Buscar por texto' value={search} onChange={e=>setSearch(e.target.value)} /><label><input type='checkbox' checked={onlyAvailable} onChange={e=>setOnlyAvailable(e.target.checked)} /> Solo disponibles</label></div><div className="grid properties">{filtered.map(p=><PropertyCard key={p.id} property={p} onViewDetail={openDetail} />)}</div></section>;
}
