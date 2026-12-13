export interface NumerologyResult {
  compound_number: number
  final_number: number
  keyword: string
}

const KEYWORDS: Record<number, string> = {
  1: 'iniciativa, liderazgo, afirmación personal',
  2: 'sensibilidad, cooperación, necesidad de armonía',
  3: 'expresión, creatividad, comunicación',
  4: 'estructura, orden, responsabilidad',
  5: 'libertad, cambio, movimiento',
  6: 'cuidado, familia, responsabilidad afectiva',
  7: 'introspección, análisis, mundo interno',
  8: 'dirección, poder personal, logro, control',
  9: 'empatía, cierre de ciclos, sensibilidad social',
  11: 'intuición, alta sensibilidad, inspiración',
  22: 'construcción, visión práctica, materialización',
  33: 'servicio, cuidado profundo, enseñanza',
}

export const CONSEJO_POR_NUMERO: Record<number, string> = {
  1: 'Dale opciones en lugar de órdenes. Cuando le preguntas cómo resolverlo, se compromete más que cuando se lo impones.',
  2: 'Cuida el tono más que las palabras. Habla en privado y con calma; un regaño delante de otros le pesa el doble.',
  3: 'Conversa mientras hacen algo juntos: cocinar, caminar, ir en el carro. Le sale más fácil hablar cuando no se siente en un interrogatorio.',
  4: 'Acuerdos claros y con anticipación. Los cambios de último minuto le generan resistencia; explícale siempre el porqué.',
  5: 'Negocia espacios de libertad con límites claros. El "porque sí" le dispara la rebeldía; las conversaciones cortas le funcionan mejor.',
  6: 'Reconoce lo que hace por los demás. Necesita sentir que la relación está bien para poder hablar de lo difícil.',
  7: 'Dale tiempo antes de esperar una respuesta. Pregunta, suelta y vuelve más tarde; a veces un mensaje escrito abre más que una charla.',
  8: 'Evita las luchas de poder. Dale responsabilidades reales y reconoce sus logros concretos.',
  9: 'Le importa lo justo y cómo se sienten los demás. Explica los límites desde el impacto en otros, y después de un conflicto conversen para cerrarlo.',
  11: 'Percibe tu estado aunque no lo digas. Nómbralo con honestidad ("hoy tengo poca energía, no es contigo") para que no lo cargue como propio.',
  22: 'Muéstrale para qué sirve lo que le pides. Conecta los acuerdos con sus planes y metas.',
  33: 'Tiende a cargar con las emociones de otros. Recuérdale que no tiene que arreglarlo todo y que también puede pedir ayuda.',
}

const COMBINATION_READINGS: Record<string, string> = {
  // Entradas originales (20)
  '8-5': 'Posible tensión entre control y libertad.',
  '4-3': 'Posible tensión entre orden y expresión.',
  '6-1': 'Posible tensión entre cuidado y autonomía.',
  '2-7': 'Posible tensión entre búsqueda de cercanía y necesidad de espacio.',
  '1-2': 'Posible tensión entre dirección fuerte y sensibilidad emocional.',
  '8-3': 'Posible tensión entre autoridad y necesidad de expresión libre.',
  '4-5': 'Posible tensión entre estructura y la búsqueda de libertad.',
  '1-7': 'Posible tensión entre liderazgo y la necesidad de espacio interior.',
  '6-5': 'Posible tensión entre el cuidado activo y la necesidad de autonomía.',
  '3-4': 'Posible tensión entre la expresión libre y la búsqueda de orden.',
  '7-3': 'Posible tensión entre el mundo interno y la necesidad de comunicación.',
  '8-1': 'Posible tensión entre dos energías de liderazgo fuerte.',
  '9-1': 'Posible tensión entre la empatía y la afirmación personal.',
  '6-7': 'Posible tensión entre el cuidado activo y la necesidad de introspección.',
  '4-1': 'Posible tensión entre la estructura y la necesidad de independencia.',
  '1-5': 'Posible tensión entre la dirección y la necesidad de libertad.',
  '8-7': 'Posible tensión entre el logro externo y el mundo interno.',
  '6-3': 'Posible tensión entre el cuidado y la necesidad de expresión libre.',
  '2-1': 'Posible tensión entre la armonía y la dirección individual.',
  '9-5': 'Posible tensión entre el cierre de ciclos y la búsqueda de cambio.',

  // Pares mismo número (12)
  '1-1': 'Dos energías de liderazgo frente a frente: puede haber mucho entendimiento, o mucha competencia por quién dirige.',
  '2-2': 'Dos sensibilidades que se buscan: puede haber mucha empatía mutua, o mucha dependencia emocional.',
  '3-3': 'Dos necesidades de expresión: puede ser conexión creativa, o dos personas hablando sin escucharse.',
  '4-4': 'Dos estructuras que se encuentran: puede ser orden compartido, o rigidez sin espacio para lo imprevisto.',
  '5-5': 'Dos búsquedas de libertad: puede ser complicidad en el movimiento, o dos personas que evitan la estabilidad que necesitan.',
  '6-6': 'Dos tendencias de cuidado: puede ser mucho afecto mutuo, o dos personas compitiendo por cuidar sin dejarse cuidar.',
  '7-7': 'Dos mundos internos: puede ser comprensión profunda, o dos personas que conviven en silencio paralelo.',
  '8-8': 'Dos energías de dirección fuerte: puede ser mucho logro compartido, o dos voluntades que chocan sin ceder.',
  '9-9': 'Dos empatías: puede ser mucha sintonía emocional, o dos personas absorbiendo el dolor del otro sin poder separarse.',
  '11-11': 'Dos sensibilidades muy altas: puede ser mucha intuición compartida, o dos personas fácilmente desbordadas por la intensidad del vínculo.',
  '22-22': 'Dos visiones prácticas: puede ser mucha eficiencia compartida, o dos personas tan enfocadas en construir que descuidan la relación.',
  '33-33': 'Dos energías de servicio profundo: puede ser un vínculo muy nutritivo, o dos personas que se agoten cuidando sin poner límites.',

  // Adulto 1
  '1-3': 'Posible tensión entre la necesidad de dirección y la expresión libre del hijo/a.',
  '1-4': 'Posible tensión entre la afirmación personal y la estructura que busca el hijo/a.',
  '1-6': 'Posible tensión entre el liderazgo propio y el cuidado que el hijo/a necesita dar y recibir.',
  '1-8': 'Posible tensión entre dos energías de dirección: las dos quieren liderar.',
  '1-9': 'Posible tensión entre la afirmación individual y la empatía profunda del hijo/a.',
  '1-11': 'Posible tensión entre la dirección fuerte y la alta sensibilidad del hijo/a.',
  '1-22': 'Posible tensión entre la iniciativa personal y la visión de largo plazo del hijo/a.',
  '1-33': 'Posible tensión entre la afirmación personal y la tendencia del hijo/a a servir y cuidar.',

  // Adulto 2
  '2-3': 'Posible tensión entre la necesidad de armonía y la expresión directa del hijo/a.',
  '2-4': 'Posible tensión entre la sensibilidad emocional y la estructura rígida que busca el hijo/a.',
  '2-5': 'Posible tensión entre la cooperación y la libertad que necesita el hijo/a.',
  '2-6': 'Posible tensión entre la sensibilidad propia y la responsabilidad afectiva que el hijo/a asume.',
  '2-8': 'Posible tensión entre la necesidad de armonía y la dirección fuerte del hijo/a.',
  '2-9': 'Posible tensión entre dos sensibilidades emocionales: pueden absorberse mutuamente.',
  '2-11': 'Posible tensión entre la cooperación y la intuición intensa del hijo/a.',
  '2-22': 'Posible tensión entre la sensibilidad emocional y el enfoque práctico del hijo/a.',
  '2-33': 'Posible tensión entre la necesidad de armonía y el servicio profundo que el hijo/a quiere dar.',

  // Adulto 3
  '3-1': 'Posible tensión entre la necesidad de expresarse y la dirección que el adulto impone.',
  '3-2': 'Posible tensión entre la expresión libre del hijo/a y la sensibilidad del adulto que necesita armonía.',
  '3-5': 'Posible tensión entre la creatividad del hijo/a y su búsqueda simultánea de libertad: mucho movimiento, poca estructura.',
  '3-6': 'Posible tensión entre la expresión libre del hijo/a y el cuidado que el adulto quiere dar.',
  '3-8': 'Posible tensión entre la necesidad de expresión del hijo/a y la autoridad del adulto.',
  '3-9': 'Posible tensión entre la comunicación espontánea del hijo/a y la empatía profunda del adulto.',
  '3-11': 'Posible tensión entre la expresión directa del hijo/a y la intuición sensible del adulto.',
  '3-22': 'Posible tensión entre la comunicación creativa del hijo/a y el enfoque práctico del adulto.',
  '3-33': 'Posible tensión entre la expresión libre del hijo/a y la profundidad que busca el adulto en el vínculo.',

  // Adulto 4
  '4-2': 'Posible tensión entre la estructura del adulto y la sensibilidad del hijo/a.',
  '4-6': 'Posible tensión entre el orden del adulto y el cuidado afectivo del hijo/a.',
  '4-7': 'Posible tensión entre la estructura externa y el mundo interno del hijo/a.',
  '4-8': 'Posible tensión entre el orden del adulto y el poder personal que ejerce el hijo/a.',
  '4-9': 'Posible tensión entre la responsabilidad del adulto y la empatía amplia del hijo/a.',
  '4-11': 'Posible tensión entre la estructura del adulto y la alta sensibilidad del hijo/a.',
  '4-22': 'Posible tensión entre el orden cotidiano y la visión de largo plazo del hijo/a.',
  '4-33': 'Posible tensión entre la responsabilidad del adulto y el servicio profundo que busca el hijo/a.',

  // Adulto 5
  '5-1': 'Posible tensión entre la búsqueda de libertad del hijo/a y la dirección del adulto.',
  '5-2': 'Posible tensión entre el movimiento del hijo/a y la necesidad de armonía del adulto.',
  '5-3': 'Posible tensión entre la libertad del hijo/a y su propia necesidad de expresarse: energía difícil de canalizar.',
  '5-4': 'Posible tensión entre la libertad del hijo/a y la estructura del adulto.',
  '5-6': 'Posible tensión entre el movimiento constante del hijo/a y el cuidado que el adulto quiere dar.',
  '5-7': 'Posible tensión entre la libertad del hijo/a y la introspección del adulto.',
  '5-8': 'Posible tensión entre el movimiento del hijo/a y el control del adulto.',
  '5-9': 'Posible tensión entre la búsqueda de cambio del hijo/a y la empatía profunda del adulto.',
  '5-11': 'Posible tensión entre la libertad del hijo/a y la intuición sensible del adulto.',
  '5-22': 'Posible tensión entre el movimiento del hijo/a y la visión práctica del adulto.',
  '5-33': 'Posible tensión entre la necesidad de libertad del hijo/a y el vínculo profundo que busca el adulto.',

  // Adulto 6
  '6-2': 'Posible tensión entre el cuidado activo del adulto y la sensibilidad del hijo/a que también necesita armonía.',
  '6-4': 'Posible tensión entre el cuidado familiar y la estructura rígida del hijo/a.',
  '6-8': 'Posible tensión entre el cuidado del adulto y el poder personal que ejerce el hijo/a.',
  '6-9': 'Posible tensión entre el cuidado activo y la empatía profunda: dos formas de querer que pueden chocar.',
  '6-11': 'Posible tensión entre la responsabilidad afectiva del adulto y la alta sensibilidad del hijo/a.',
  '6-22': 'Posible tensión entre el cuidado cotidiano y la visión de largo plazo del hijo/a.',
  '6-33': 'Posible tensión entre dos energías de cuidado: pueden agotarse mutuamente.',

  // Adulto 7
  '7-1': 'Posible tensión entre el mundo interno del adulto y la dirección fuerte del hijo/a.',
  '7-2': 'Posible tensión entre la introspección del adulto y la sensibilidad del hijo/a que busca conexión.',
  '7-4': 'Posible tensión entre el análisis del adulto y la estructura que busca el hijo/a.',
  '7-5': 'Posible tensión entre la introspección del adulto y el movimiento constante del hijo/a.',
  '7-6': 'Posible tensión entre el mundo interno del adulto y el cuidado que el hijo/a quiere dar o recibir.',
  '7-8': 'Posible tensión entre la introspección del adulto y el poder externo del hijo/a.',
  '7-9': 'Posible tensión entre el análisis del adulto y la empatía del hijo/a.',
  '7-11': 'Posible tensión entre el análisis y la intuición: dos mundos internos con distintos lenguajes.',
  '7-22': 'Posible tensión entre la introspección del adulto y el enfoque práctico del hijo/a.',
  '7-33': 'Posible tensión entre el mundo interno del adulto y el servicio profundo que busca el hijo/a.',

  // Adulto 8
  '8-2': 'Posible tensión entre el poder del adulto y la sensibilidad del hijo/a.',
  '8-4': 'Posible tensión entre el liderazgo del adulto y la estructura del hijo/a.',
  '8-6': 'Posible tensión entre el poder personal del adulto y el cuidado del hijo/a.',
  '8-9': 'Posible tensión entre el logro externo del adulto y la empatía profunda del hijo/a.',
  '8-11': 'Posible tensión entre el control del adulto y la alta sensibilidad del hijo/a.',
  '8-22': 'Posible tensión entre el poder personal del adulto y la visión práctica del hijo/a.',
  '8-33': 'Posible tensión entre la dirección del adulto y el servicio profundo del hijo/a.',

  // Adulto 9
  '9-2': 'Posible tensión entre la empatía del adulto y la sensibilidad del hijo/a: pueden perderse en el mundo emocional del otro.',
  '9-3': 'Posible tensión entre el cierre de ciclos del adulto y la expresión libre del hijo/a.',
  '9-4': 'Posible tensión entre la empatía del adulto y la estructura del hijo/a.',
  '9-6': 'Posible tensión entre la empatía profunda y el cuidado activo: dos formas de querer que pueden chocar.',
  '9-7': 'Posible tensión entre la empatía del adulto y la introspección del hijo/a.',
  '9-8': 'Posible tensión entre la empatía del adulto y el poder del hijo/a.',
  '9-11': 'Posible tensión entre la empatía del adulto y la alta sensibilidad del hijo/a: mucha intensidad emocional entre los dos.',
  '9-22': 'Posible tensión entre la sensibilidad social del adulto y el pragmatismo del hijo/a.',
  '9-33': 'Posible tensión entre la empatía del adulto y el servicio profundo del hijo/a: pueden agotarse cuidando.',

  // Adulto 11
  '11-1': 'Posible tensión entre la intuición del adulto y la afirmación personal del hijo/a.',
  '11-2': 'Posible tensión entre la alta sensibilidad del adulto y la sensibilidad del hijo/a: mucha intensidad entre los dos.',
  '11-3': 'Posible tensión entre la intuición del adulto y la expresión directa del hijo/a.',
  '11-4': 'Posible tensión entre la sensibilidad intuitiva del adulto y la estructura del hijo/a.',
  '11-5': 'Posible tensión entre la intuición del adulto y la libertad del hijo/a.',
  '11-6': 'Posible tensión entre la alta sensibilidad del adulto y el cuidado del hijo/a.',
  '11-7': 'Posible tensión entre la intuición del adulto y la introspección del hijo/a.',
  '11-8': 'Posible tensión entre la sensibilidad del adulto y el poder del hijo/a.',
  '11-9': 'Posible tensión entre la intuición del adulto y la empatía del hijo/a: mucha sensibilidad entre los dos.',
  '11-22': 'Posible tensión entre la inspiración del adulto y el pragmatismo del hijo/a.',
  '11-33': 'Posible tensión entre la alta sensibilidad del adulto y el servicio profundo del hijo/a.',

  // Adulto 22
  '22-1': 'Posible tensión entre la visión práctica del adulto y la iniciativa individual del hijo/a.',
  '22-2': 'Posible tensión entre el pragmatismo del adulto y la sensibilidad del hijo/a.',
  '22-3': 'Posible tensión entre la construcción práctica del adulto y la expresión libre del hijo/a.',
  '22-4': 'Posible tensión entre la visión de largo plazo y el orden cotidiano: dos formas de estructura.',
  '22-5': 'Posible tensión entre la construcción del adulto y la libertad del hijo/a.',
  '22-6': 'Posible tensión entre el pragmatismo del adulto y el cuidado del hijo/a.',
  '22-7': 'Posible tensión entre la visión práctica del adulto y el mundo interno del hijo/a.',
  '22-8': 'Posible tensión entre la visión práctica y el poder personal: dos energías de logro.',
  '22-9': 'Posible tensión entre el pragmatismo del adulto y la empatía del hijo/a.',
  '22-11': 'Posible tensión entre el pragmatismo del adulto y la intuición del hijo/a.',
  '22-33': 'Posible tensión entre la construcción práctica del adulto y el servicio profundo del hijo/a.',

  // Adulto 33
  '33-1': 'Posible tensión entre el servicio profundo del adulto y la iniciativa individual del hijo/a.',
  '33-2': 'Posible tensión entre el servicio profundo y la sensibilidad: dos formas de conectar que pueden agotarse.',
  '33-3': 'Posible tensión entre la profundidad del adulto y la expresión libre del hijo/a.',
  '33-4': 'Posible tensión entre el servicio del adulto y la estructura del hijo/a.',
  '33-5': 'Posible tensión entre el vínculo profundo del adulto y la libertad del hijo/a.',
  '33-6': 'Posible tensión entre dos energías de cuidado: pueden agotarse sin poner límites.',
  '33-7': 'Posible tensión entre el servicio del adulto y el mundo interno del hijo/a.',
  '33-8': 'Posible tensión entre el servicio del adulto y el poder personal del hijo/a.',
  '33-9': 'Posible tensión entre el cuidado profundo del adulto y la empatía amplia del hijo/a.',
  '33-11': 'Posible tensión entre el servicio profundo del adulto y la alta sensibilidad del hijo/a.',
  '33-22': 'Posible tensión entre el servicio del adulto y la visión práctica del hijo/a.',
}

function sumDigits(n: number): number {
  return n
    .toString()
    .split('')
    .reduce((acc, d) => acc + parseInt(d), 0)
}

function reduceToFinal(n: number): number {
  if (n === 11 || n === 22 || n === 33 || n <= 9) return n
  return reduceToFinal(sumDigits(n))
}

export function calculateNumerology(date: string): NumerologyResult {
  const digits = date.replace(/-/g, '').split('').map(Number)
  const compound_number = digits.reduce((a, b) => a + b, 0)
  const final_number = reduceToFinal(compound_number)
  const keyword = KEYWORDS[final_number] ?? 'energía en construcción'
  return { compound_number, final_number, keyword }
}

export function getLecturaSimbolica(adultoFinal: number, hijoFinal: number): string {
  const key = `${adultoFinal}-${hijoFinal}`
  if (COMBINATION_READINGS[key]) return COMBINATION_READINGS[key]
  const keyReverse = `${hijoFinal}-${adultoFinal}`
  if (COMBINATION_READINGS[keyReverse]) return COMBINATION_READINGS[keyReverse]
  return 'Usar como referencia simbólica complementaria. Revisar junto con el diagnóstico relacional antes de sacar conclusiones.'
}
