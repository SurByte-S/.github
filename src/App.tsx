import { useState } from 'react';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import Valuation from './pages/Valuation';
import Contact from './pages/Contact';

type View = 'home'|'properties'|'detail'|'valuation'|'contact';
export default function App(){
  const [view,setView]=useState<View>('home');
  const [propertyId,setPropertyId]=useState('');
  return <main><header><nav><button onClick={()=>setView('home')}>Inicio</button><button onClick={()=>setView('properties')}>Propiedades</button><button onClick={()=>setView('valuation')}>Tasación</button><button onClick={()=>setView('contact')}>Contacto</button></nav></header>{view==='home'&&<Home goTo={setView} openDetail={(id)=>{setPropertyId(id);setView('detail');}}/>}{view==='properties'&&<Properties openDetail={(id)=>{setPropertyId(id);setView('detail');}}/>}{view==='detail'&&<PropertyDetail propertyId={propertyId}/>} {view==='valuation'&&<Valuation/>}{view==='contact'&&<Contact/>}</main>
}
