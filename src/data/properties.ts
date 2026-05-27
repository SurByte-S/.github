export type PropertyType = 'casa' | 'departamento' | 'terreno' | 'local' | 'cochera' | 'otro';
export type OperationType = 'venta' | 'alquiler';
export type PropertyStatus = 'disponible' | 'reservado' | 'vendido' | 'alquilado';

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  operation: OperationType;
  location: string;
  price: number;
  currency: 'USD' | 'ARS';
  status: PropertyStatus;
  bedrooms?: number;
  bathrooms?: number;
  areaM2: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  addressApprox: string;
  whatsappMessage: string;
}

// Propiedades demo. Reemplazar por propiedades reales de la inmobiliaria.
export const properties: Property[] = [
  {
    id: 'demo-1', title: 'Casa familiar con patio en Malargüe', type: 'casa', operation: 'venta', location: 'Malargüe centro',
    price: 85000, currency: 'USD', status: 'disponible', bedrooms: 3, bathrooms: 2, areaM2: 140,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80',
    images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80'],
    description: 'Propiedad demo ideal para familia, con patio amplio y excelente iluminación natural.',
    features: ['Living comedor', 'Cocina integrada', 'Patio con churrasquera'],
    addressApprox: 'Zona céntrica de Malargüe',
    whatsappMessage: 'Hola, me interesa la casa familiar con patio en Malargüe.'
  },
  {
    id: 'demo-2', title: 'Departamento de 2 ambientes', type: 'departamento', operation: 'alquiler', location: 'Barrio sur, Malargüe',
    price: 380000, currency: 'ARS', status: 'disponible', bedrooms: 1, bathrooms: 1, areaM2: 52,
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    images: ['https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'],
    description: 'Departamento demo funcional, cercano a comercios y servicios.',
    features: ['Balcón', 'Conexión para lavarropas'],
    addressApprox: 'Barrio sur de Malargüe',
    whatsappMessage: 'Hola, me interesa el departamento de 2 ambientes en alquiler.'
  }
];
