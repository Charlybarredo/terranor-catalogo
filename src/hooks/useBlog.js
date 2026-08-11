import { useQuery } from '@tanstack/react-query'

export const DEMO_POSTS = [
  {
    id: '1',
    slug: 'tasas-creditos-hipotecarios-2024',
    titulo: 'Créditos hipotecarios UVA: qué cambió y qué podés esperar',
    tag: 'Financiamiento',
    imagen: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&q=80',
    resumen: 'El Banco Central bajó la tasa de referencia y varios bancos relanzaron líneas UVA con condiciones más accesibles. Te explicamos qué significa para quienes quieren comprar.',
    contenido: `Los créditos hipotecarios UVA volvieron a estar en el centro de la escena después de que el Banco Central ajustara la tasa de política monetaria. Varios bancos públicos y privados relanzaron sus líneas con cuotas más bajas en pesos respecto a los últimos meses.

El punto clave es que la cuota inicial depende del valor del inmueble en pesos y del ingreso que el banco considere acreditable. Con la baja de tasas, el ticket de acceso se amplió: alguien con ingresos formales de $800.000 mensuales podría calificar para créditos de entre $30 y $50 millones dependiendo del banco.

Para propiedades en Villa María y la región, esto representa una oportunidad real para quienes tienen ingreso en blanco y están buscando su primera vivienda o un departamento de inversión. Los plazos más comunes son 20 y 30 años, con cuotas que arrancan en valores razonables pero que ajustan por inflación (CER).

Lo que hay que tener en cuenta: el valor de la cuota sube con el índice de precios, no con el dólar. Si la inflación baja sostenidamente, el crédito UVA es una de las mejores herramientas disponibles. Si la inflación se acelera, la cuota crece más rápido de lo esperado.`,
    fuente_url: 'https://www.bcra.gob.ar',
    fuente_label: 'Banco Central de la República Argentina',
    como_te_afecta: 'Si estás alquilando y pagás más de $400.000 por mes, puede ser el momento de analizar si una cuota hipotecaria te sale similar o menos. En Terranor te ayudamos a calcular el escenario concreto para tu situación y a identificar propiedades compatibles con los montos que ofrece cada banco.',
    fecha: '2024-11-15',
  },
  {
    id: '2',
    slug: 'mercado-inmobiliario-villa-maria-2024',
    titulo: 'El mercado de Villa María: precios, demanda y qué se mueve más',
    tag: 'Mercado local',
    imagen: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    resumen: 'Un repaso del comportamiento del mercado inmobiliario local durante este año: qué tipos de propiedad se vendieron más rápido, cómo evolucionaron los valores y qué esperar para los próximos meses.',
    contenido: `Villa María consolidó en 2024 un mercado activo, especialmente en los segmentos de departamentos de 1 y 2 dormitorios y terrenos en barrios cerrados de la periferia. El canal de ventas se reactivó a partir del segundo trimestre, impulsado por la vuelta de los créditos hipotecarios y por una mayor estabilidad cambiaria.

Los precios en dólares, que habían caído entre 2019 y 2023, mostraron una leve recuperación. Los departamentos usados de 2 dormitorios se cotizan hoy entre USD 45.000 y USD 75.000 según la zona y el estado. Las casas en barrio tradicional (zona céntrica y aledaños) oscilan entre USD 70.000 y USD 130.000 para 3 dormitorios.

El segmento de alquiler tuvo aumentos sostenidos durante todo el año. Con la nueva Ley de Alquileres, los contratos se indexan mensualmente y las renovaciones son más previsibles, lo que trajo más propietarios a ofrecer sus inmuebles. El stock de alquileres creció pero la demanda también, especialmente de estudiantes universitarios y familias jóvenes.

Lo que más se demoró: propiedades con precios por encima del mercado y locales comerciales en zonas periféricas, que siguen con alta vacancia.`,
    fuente_url: 'https://www.cadainmobiliaria.org.ar',
    fuente_label: 'Cámara Argentina de Inmobiliarias',
    como_te_afecta: 'Si tenés una propiedad y estás pensando en vender o alquilar, este es un buen momento para hacer una tasación actualizada. Los valores cambiaron y muchos propietarios están trabajando con precios desactualizados. Contactanos y te damos un análisis de mercado sin costo.',
    fecha: '2024-10-28',
  },
  {
    id: '3',
    slug: 'ley-alquileres-cambios-propietarios',
    titulo: 'Nueva Ley de Alquileres: lo que tenés que saber si sos propietario',
    tag: 'Legislación',
    imagen: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80',
    resumen: 'La ley modificó los plazos mínimos, los índices de actualización y las condiciones para renovar. Resumimos los puntos más importantes para propietarios que quieren alquilar con seguridad.',
    contenido: `La reforma a la Ley de Alquileres que entró en vigor en 2023 y se consolidó en 2024 introdujo cambios relevantes que afectan tanto a propietarios como a inquilinos. Estos son los puntos más importantes:

**Plazo mínimo:** Se redujo de 3 años a 2 años para vivienda. Esto da más flexibilidad a propietarios que necesitan recuperar el inmueble en menor tiempo.

**Actualización:** El contrato puede indexarse por el índice ICL (Índice de Contratos de Locación) que publica el BCRA, o por otro índice acordado entre las partes. La actualización puede ser mensual, trimestral o según lo que firmen. Esto reemplazó el viejo esquema anual que generaba distorsiones.

**Garantías:** Se mantiene la posibilidad de pedir garantía propietaria, seguro de caución o aval bancario. Los seguros de caución ganaron terreno como alternativa práctica y rápida.

**Rescisión anticipada:** El inquilino puede rescindir a partir del sexto mes, con preaviso de 30 días. Si lo hace antes del primer año, paga un mes de alquiler de indemnización; después del primer año, 15 días.

**Registro:** Los contratos deben registrarse en AFIP para que el propietario pueda deducir gastos y el inquilino cuente con la protección legal.`,
    fuente_url: 'https://www.argentina.gob.ar',
    fuente_label: 'Argentina.gob.ar — Ley de Alquileres',
    como_te_afecta: 'Si tenés una propiedad en alquiler o estás por poner una, te ayudamos a estructurar el contrato correctamente, elegir el índice más conveniente y encontrar el inquilino adecuado con las garantías que necesitás. Operamos con escribanías y estudios de la zona para que todo quede en regla.',
    fecha: '2024-09-10',
  },
]

function fetchPosts() {
  const sheetId = import.meta.env.VITE_SHEET_ID
  const apiKey  = import.meta.env.VITE_GOOGLE_API_KEY
  if (!sheetId || !apiKey) return Promise.resolve(DEMO_POSTS)

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/Blog!A2:K200?key=${apiKey}`
  return fetch(url)
    .then(r => { if (!r.ok) throw new Error('sheets'); return r.json() })
    .then(data => {
      if (!data.values?.length) return DEMO_POSTS
      return data.values.map((row, i) => ({
        id:           row[0] || String(i + 1),
        slug:         row[1] || `noticia-${i + 1}`,
        titulo:       row[2] || '',
        tag:          row[3] || 'Noticias',
        imagen:       row[4] || '',
        resumen:      row[5] || '',
        contenido:    row[6] || '',
        fuente_url:   row[7] || '',
        fuente_label: row[8] || 'Ver fuente',
        como_te_afecta: row[9] || '',
        fecha:        row[10] || '',
      }))
    })
    .catch(() => DEMO_POSTS)
}

export function useBlog() {
  return useQuery({
    queryKey: ['blog'],
    queryFn: fetchPosts,
    staleTime: 5 * 60 * 1000,
  })
}

export function usePost(slug) {
  const { data: posts = [], ...rest } = useBlog()
  return { data: posts.find(p => p.slug === slug) || null, ...rest }
}
