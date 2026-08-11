import { useQuery } from '@tanstack/react-query'

const SHEET_ID = import.meta.env.VITE_SHEET_ID || ''
const API_KEY  = import.meta.env.VITE_GOOGLE_API_KEY || ''

// Column mapping from Google Sheets
const COLUMNS = [
  'id', 'titulo', 'tipo', 'operacion', 'precio', 'moneda',
  'ubicacion', 'ciudad', 'provincia', 'superficie_total',
  'superficie_cubierta', 'ambientes', 'dormitorios', 'banos',
  'cocheras', 'descripcion', 'imagen_principal', 'imagenes',
  'destacada', 'activa', 'etiqueta',
]

function parseRow(row) {
  const prop = {}
  COLUMNS.forEach((col, i) => {
    prop[col] = row[i] ?? ''
  })
  prop.precio = Number(prop.precio) || 0
  prop.superficie_total = Number(prop.superficie_total) || 0
  prop.superficie_cubierta = Number(prop.superficie_cubierta) || 0
  prop.ambientes = Number(prop.ambientes) || 0
  prop.dormitorios = Number(prop.dormitorios) || 0
  prop.banos = Number(prop.banos) || 0
  prop.cocheras = Number(prop.cocheras) || 0
  prop.destacada = prop.destacada?.toLowerCase() === 'si' || prop.destacada === '1'
  prop.activa = prop.activa?.toLowerCase() !== 'no' && prop.activa !== '0'
  prop.imagenes = prop.imagenes
    ? prop.imagenes.split(',').map(s => s.trim()).filter(Boolean)
    : []
  return prop
}

async function fetchProperties() {
  if (!SHEET_ID || !API_KEY) return DEMO_PROPERTIES

  const range = 'Propiedades!A2:U'
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}?key=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Error al cargar propiedades')
  const data = await res.json()
  return (data.values || []).map(parseRow).filter(p => p.activa)
}

export function useProperties() {
  return useQuery({ queryKey: ['properties'], queryFn: fetchProperties })
}

export function useProperty(id) {
  const { data: all, ...rest } = useProperties()
  return {
    ...rest,
    data: all?.find(p => p.id === id),
  }
}

// Demo data while Google Sheets is not configured
export const DEMO_PROPERTIES = [
  {
    id: '1',
    titulo: 'Casa en barrio privado con amenities',
    tipo: 'Casa',
    operacion: 'Venta',
    precio: 450000,
    moneda: 'USD',
    ubicacion: 'Av. del Lago 1200',
    ciudad: 'Nordelta',
    provincia: 'Buenos Aires',
    superficie_total: 600,
    superficie_cubierta: 320,
    ambientes: 6,
    dormitorios: 4,
    banos: 3,
    cocheras: 2,
    descripcion: 'Espléndida residencia ubicada en el corazón de Nordelta. Amplios espacios de doble altura, cocina gourmet integrada al living-comedor, y jardín con piscina climatizada. Terminaciones premium en cada detalle.',
    imagen_principal: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    ],
    destacada: true,
    activa: true,
    etiqueta: 'Oportunidad',
  },
  {
    id: '2',
    titulo: 'Departamento de lujo en torre premium',
    tipo: 'Departamento',
    operacion: 'Venta',
    precio: 290000,
    moneda: 'USD',
    ubicacion: 'Puerto Madero Este 850',
    ciudad: 'CABA',
    provincia: 'Buenos Aires',
    superficie_total: 0,
    superficie_cubierta: 145,
    ambientes: 4,
    dormitorios: 3,
    banos: 2,
    cocheras: 1,
    descripcion: 'Unidad única con vistas panorámicas al Río de la Plata. Pisos de madera de roble, terminaciones importadas y amenities de primer nivel: spa, rooftop pool y concierge 24hs.',
    imagen_principal: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    ],
    destacada: true,
    activa: true,
    etiqueta: 'Nuevo',
  },
  {
    id: '3',
    titulo: 'Chalet moderno con vistas a la sierra',
    tipo: 'Casa',
    operacion: 'Venta',
    precio: 380000,
    moneda: 'USD',
    ubicacion: 'Los Aromos 340',
    ciudad: 'La Cumbre',
    provincia: 'Córdoba',
    superficie_total: 1200,
    superficie_cubierta: 280,
    ambientes: 5,
    dormitorios: 3,
    banos: 2,
    cocheras: 2,
    descripcion: 'Diseño contemporáneo integrado al paisaje serrano. Grandes ventanales, deck de madera dura, chimenea y jardín con piscina de borde infinito mirando las sierras.',
    imagen_principal: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80',
    imagenes: [],
    destacada: false,
    activa: true,
    etiqueta: '',
  },
  {
    id: '4',
    titulo: 'PH con terraza privada y amenities',
    tipo: 'PH',
    operacion: 'Alquiler',
    precio: 3500,
    moneda: 'USD',
    ubicacion: 'Av. Libertador 4500',
    ciudad: 'Palermo',
    provincia: 'Buenos Aires',
    superficie_total: 0,
    superficie_cubierta: 210,
    ambientes: 5,
    dormitorios: 3,
    banos: 3,
    cocheras: 1,
    descripcion: 'Exclusivo penthouse con terraza privada de 80 m² y vistas 360° sobre Palermo. Cocina de diseño, placares a medida, domótica integrada.',
    imagen_principal: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    imagenes: [],
    destacada: true,
    activa: true,
    etiqueta: 'Premium',
  },
  {
    id: '5',
    titulo: 'Terreno en countries zona norte',
    tipo: 'Terreno',
    operacion: 'Venta',
    precio: 95000,
    moneda: 'USD',
    ubicacion: 'Lote 42 — Manzana C',
    ciudad: 'Pilar',
    provincia: 'Buenos Aires',
    superficie_total: 1000,
    superficie_cubierta: 0,
    ambientes: 0,
    dormitorios: 0,
    banos: 0,
    cocheras: 0,
    descripcion: 'Lote plano con excelente orientación, en barrio privado de alta categoría con seguridad 24hs, laguna artificial y parque propio.',
    imagen_principal: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
    imagenes: [],
    destacada: false,
    activa: true,
    etiqueta: '',
  },
  {
    id: '6',
    titulo: 'Oficina AAA en edificio corporativo',
    tipo: 'Oficina',
    operacion: 'Alquiler',
    precio: 5000,
    moneda: 'USD',
    ubicacion: 'Bouchard 710, Piso 18',
    ciudad: 'Microcentro',
    provincia: 'Buenos Aires',
    superficie_total: 0,
    superficie_cubierta: 320,
    ambientes: 0,
    dormitorios: 0,
    banos: 4,
    cocheras: 3,
    descripcion: 'Piso completo en edificio categoría A+ con certificación LEED. Planta libre, sistema BMS, generador propio y 4 cocheras fijas.',
    imagen_principal: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    imagenes: [],
    destacada: false,
    activa: true,
    etiqueta: '',
  },
]
