export function formatPrice(price, moneda = 'USD') {
  if (!price) return '—'
  const sym = moneda === 'USD' ? 'USD' : '$'
  return `${sym} ${price.toLocaleString('es-AR')}`
}

export function formatArea(m2) {
  if (!m2) return null
  return `${m2.toLocaleString('es-AR')} m²`
}

export const TIPOS = ['Casa', 'Departamento', 'Dúplex', 'Terreno', 'Oficina', 'Local', 'Galpón', 'Cocheras', 'Campo']
export const OPERACIONES = ['Venta', 'Alquiler']

export const WA_NUMBER = '5435344401900'
export const WA_URL = `https://wa.me/${WA_NUMBER}`
