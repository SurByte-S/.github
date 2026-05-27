import { FormEvent, useState } from 'react';
import { getWhatsAppUrl } from '../config/siteConfig';

export default function Valuation() {
  const [form, setForm] = useState({name:'',phone:'',email:'',address:'',type:'',operation:'consultar',meters:'',comments:''});
  const submit = (e: FormEvent) => { e.preventDefault(); if (!form.name || !form.phone || !form.address || !form.type) return;
    const msg = `Hola, quiero solicitar una tasación.\nNombre: ${form.name}\nTeléfono: ${form.phone}\nDirección: ${form.address}\nTipo de propiedad: ${form.type}\nOperación: ${form.operation}\nMetros aproximados: ${form.meters}\nComentarios: ${form.comments}\nEmail: ${form.email || 'No informado'}`;
    window.open(getWhatsAppUrl(msg), '_blank');
  };
  return <section><h1>Solicitar tasación inmobiliaria en Malargüe</h1><form onSubmit={submit} className='form'>{['name','phone','address','type'].map((f,i)=><input key={f} required placeholder={['Nombre y apellido','Teléfono','Dirección de la propiedad','Tipo de propiedad'][i]} value={(form as any)[f]} onChange={e=>setForm({...form,[f]:e.target.value})} />)}<input placeholder='Email (opcional)' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /><select value={form.operation} onChange={e=>setForm({...form,operation:e.target.value})}><option value='vender'>Vender</option><option value='alquilar'>Alquilar</option><option value='consultar'>Consultar</option></select><input placeholder='Metros aproximados' value={form.meters} onChange={e=>setForm({...form,meters:e.target.value})} /><textarea placeholder='Comentarios' value={form.comments} onChange={e=>setForm({...form,comments:e.target.value})} /><button className='btn' type='submit'>Enviar por WhatsApp</button></form></section>;
}
