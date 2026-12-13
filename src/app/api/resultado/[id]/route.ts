import { NextRequest, NextResponse } from 'next/server'
import { CONSEJO_POR_NUMERO } from '@/lib/numerologia'

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params

  if (!id || id.startsWith('demo-')) {
    return NextResponse.json({ error: 'Resultado no disponible' }, { status: 404 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseServiceKey) {
    return NextResponse.json({ error: 'Servicio no configurado' }, { status: 503 })
  }

  try {
    const { createServerClient } = await import('@/lib/supabase-server')
    const supabase = createServerClient()

    const { data, error } = await supabase
      .from('diagnosticos_surf')
      .select(
        'nombre_adulto, nombre_hijo, genero_hijo, principal_preocupacion, ola_principal, fase_surf, resultado_visible, prioridad_comercial, adulto_final_number, hijo_final_number, adulto_numerology_keyword, hijo_numerology_keyword'
      )
      .eq('id', id)
      .single()

    if (error || !data) {
      console.error('[resultado] Supabase fetch error:', error?.message)
      return NextResponse.json({ error: 'Resultado no encontrado' }, { status: 404 })
    }

    const hijoFinalNumber = data.hijo_final_number as number | undefined
    const record = {
      nombre_adulto: data.nombre_adulto,
      nombre_hijo: data.nombre_hijo,
      genero_hijo: data.genero_hijo,
      principal_preocupacion: data.principal_preocupacion,
      ola_principal: data.ola_principal,
      fase_surf: data.fase_surf,
      resultado_visible: data.resultado_visible,
      prioridad_comercial: data.prioridad_comercial,
      adulto_final_number: data.adulto_final_number,
      hijo_final_number: hijoFinalNumber,
      palabra_adulto: data.adulto_numerology_keyword,
      palabra_hijo: data.hijo_numerology_keyword,
      consejo_hijo: hijoFinalNumber ? (CONSEJO_POR_NUMERO[hijoFinalNumber] ?? '') : '',
    }

    return NextResponse.json({ record }, { status: 200 })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[resultado] Error inesperado:', message)
    return NextResponse.json(
      { error: 'El servicio no está disponible. Intenta en unos minutos.' },
      { status: 503 }
    )
  }
}
