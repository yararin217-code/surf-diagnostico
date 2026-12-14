import { NextRequest, NextResponse } from 'next/server'
import { fullFormSchema } from '@/lib/validations'
import { calcularResultado } from '@/lib/diagnostico'
import { calculateNumerology, getLecturaSimbolica, CONSEJO_POR_NUMERO } from '@/lib/numerologia'

const supabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const parsed = fullFormSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Datos inválidos', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Validar coherencia edad_hijo vs cumple_hijo (máx. 1 año de diferencia)
    if (data.cumple_hijo) {
      const childBirth = new Date(data.cumple_hijo)
      const today = new Date()
      const ageFromBirth = (today.getTime() - childBirth.getTime()) / (365.25 * 24 * 60 * 60 * 1000)
      if (Math.abs(ageFromBirth - data.edad_hijo) > 1) {
        return NextResponse.json(
          { error: 'La fecha de nacimiento no coincide con la edad indicada. Por favor, verifica los datos.' },
          { status: 400 }
        )
      }
    }

    // Detectar si la edad está fuera del rango del diagnóstico
    const edadFueraDeRango = data.edad_hijo < 10 || data.edad_hijo > 25

    if (edadFueraDeRango) {
      const record = {
        nombre_adulto: data.nombre_adulto,
        nombre_hijo: data.nombre_hijo,
        edad_hijo: data.edad_hijo,
        fuera_de_rango: true,
      }

      // Guardar igualmente si Supabase está configurado
      if (supabaseConfigured) {
        const { createServerClient } = await import('@/lib/supabase-server')
        const supabase = createServerClient()
        await supabase.from('diagnosticos_surf').insert({
          nombre_adulto: data.nombre_adulto,
          email: data.email,
          whatsapp: data.whatsapp,
          rol: data.rol,
          cumple_adulto: data.cumple_adulto,
          nombre_hijo: data.nombre_hijo,
          edad_hijo: data.edad_hijo,
          cumple_hijo: data.cumple_hijo,
          genero_hijo: data.genero_hijo,
          principal_preocupacion: data.principal_preocupacion,
          acepta_contacto: data.acepta_contacto,
          q_cierre: data.q_cierre,
          q_discusion_limites: data.q_discusion_limites,
          q_consecuencias: data.q_consecuencias,
          q_reparacion: data.q_reparacion,
          q_culpa_cansancio: data.q_culpa_cansancio,
          q_comunicacion_emocional: data.q_comunicacion_emocional,
          q_acuerdos: data.q_acuerdos,
          q_rechazo: data.q_rechazo,
          q_miedo_perder_vinculo: data.q_miedo_perder_vinculo,
          q_sin_ruta: data.q_sin_ruta,
          promedio_total: 0,
          ola_principal: 'Fuera de rango',
          fase_surf: 'N/A',
          resultado_visible: { ola_principal: 'Fuera de rango', explicacion: '', fase_surf: '', reto: '', frase_puente: '' },
          prioridad_comercial: 'Alta',
          nota_interna: `Edad fuera de rango: ${data.edad_hijo} años. Contactar directamente.`,
        })
      }

      const demoId = `demo-${Date.now()}`
      return NextResponse.json({ id: demoId, record, fuera_de_rango: true }, { status: 201 })
    }

    const { resultado_visible, promedio_total, prioridad_comercial } = calcularResultado(
      {
        q_cierre: data.q_cierre,
        q_discusion_limites: data.q_discusion_limites,
        q_consecuencias: data.q_consecuencias,
        q_reparacion: data.q_reparacion,
        q_culpa_cansancio: data.q_culpa_cansancio,
        q_comunicacion_emocional: data.q_comunicacion_emocional,
        q_acuerdos: data.q_acuerdos,
        q_rechazo: data.q_rechazo,
        q_miedo_perder_vinculo: data.q_miedo_perder_vinculo,
        q_sin_ruta: data.q_sin_ruta,
      },
      data.edad_hijo,
      data.principal_preocupacion,
      data.nombre_adulto,
      data.nombre_hijo
    )

    const adultoNum = calculateNumerology(data.cumple_adulto)
    const hijoNum = calculateNumerology(data.cumple_hijo)
    const lecturaSimbolica = getLecturaSimbolica(adultoNum.final_number, hijoNum.final_number)

    const nota_interna = [
      `Adulto: número ${adultoNum.final_number} (${adultoNum.keyword}).`,
      `Hijo/a: número ${hijoNum.final_number} (${hijoNum.keyword}).`,
      `Lectura simbólica: ${lecturaSimbolica}`,
      `Prioridad comercial: ${prioridad_comercial}.`,
    ].join(' ')

    const alerta_salud_mental =
      data.principal_preocupacion === 'Ansiedad, tristeza o aislamiento' ||
      resultado_visible.intensidad === 'Momento crítico'

    const nota_evaluacion_profesional =
      data.principal_preocupacion === 'Apatía o falta de motivación' ||
      data.principal_preocupacion === 'Baja autoestima'
        ? 'Si esto lleva varias semanas o notas cambios en sueño, apetito o ánimo, vale la pena una valoración con un profesional de salud mental.'
        : undefined

    const record = {
      nombre_adulto: data.nombre_adulto,
      nombre_hijo: data.nombre_hijo,
      genero_hijo: data.genero_hijo,
      principal_preocupacion: data.principal_preocupacion,
      ola_principal: resultado_visible.ola_principal,
      fase_surf: resultado_visible.fase_surf,
      resultado_visible: {
        ...resultado_visible,
        palabra_adulto: adultoNum.keyword,
        palabra_hijo: hijoNum.keyword,
        alerta_salud_mental,
        ...(nota_evaluacion_profesional ? { nota_evaluacion_profesional } : {}),
      },
      prioridad_comercial,
      adulto_final_number: adultoNum.final_number,
      hijo_final_number: hijoNum.final_number,
      palabra_adulto: adultoNum.keyword,
      palabra_hijo: hijoNum.keyword,
      consejo_hijo: CONSEJO_POR_NUMERO[hijoNum.final_number] ?? '',
    }

    // Modo demo: sin Supabase configurado
    if (!supabaseConfigured) {
      const demoId = `demo-${Date.now()}`
      return NextResponse.json({ id: demoId, record }, { status: 201 })
    }

    // Modo producción: guardar en Supabase
    const { createServerClient } = await import('@/lib/supabase-server')
    const supabase = createServerClient()

    const { data: inserted, error } = await supabase
      .from('diagnosticos_surf')
      .insert({
        nombre_adulto: data.nombre_adulto,
        email: data.email,
        whatsapp: data.whatsapp,
        rol: data.rol,
        cumple_adulto: data.cumple_adulto,
        nombre_hijo: data.nombre_hijo,
        edad_hijo: data.edad_hijo,
        cumple_hijo: data.cumple_hijo,
        genero_hijo: data.genero_hijo,
        principal_preocupacion: data.principal_preocupacion,
        acepta_contacto: data.acepta_contacto,
        q_cierre: data.q_cierre,
        q_discusion_limites: data.q_discusion_limites,
        q_consecuencias: data.q_consecuencias,
        q_reparacion: data.q_reparacion,
        q_culpa_cansancio: data.q_culpa_cansancio,
        q_comunicacion_emocional: data.q_comunicacion_emocional,
        q_acuerdos: data.q_acuerdos,
        q_rechazo: data.q_rechazo,
        q_miedo_perder_vinculo: data.q_miedo_perder_vinculo,
        q_sin_ruta: data.q_sin_ruta,
        promedio_total,
        ola_principal: resultado_visible.ola_principal,
        fase_surf: resultado_visible.fase_surf,
        resultado_visible: record.resultado_visible,
        adulto_compound_number: adultoNum.compound_number,
        adulto_final_number: adultoNum.final_number,
        adulto_numerology_keyword: adultoNum.keyword,
        hijo_compound_number: hijoNum.compound_number,
        hijo_final_number: hijoNum.final_number,
        hijo_numerology_keyword: hijoNum.keyword,
        lectura_simbolica_interna: lecturaSimbolica,
        prioridad_comercial,
        nota_interna,
      })
      .select('id')
      .single()

    if (error) {
      console.error('[diagnostico] Supabase insert error:', {
        code: error.code,
        message: error.message,
        hint: error.hint,
      })
      // Código PGRST204 o conexión rechazada suele indicar proyecto pausado
      const esPausado =
        error.message?.includes('fetch') ||
        error.message?.includes('connect') ||
        error.code === 'PGRST204'
      if (esPausado) {
        return NextResponse.json(
          { error: 'El servicio no está disponible en este momento. Intenta en unos minutos.' },
          { status: 503 }
        )
      }
      return NextResponse.json(
        { error: 'No pudimos guardar tu diagnóstico. Intenta de nuevo.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ id: inserted.id, record }, { status: 201 })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[diagnostico] Error inesperado:', message)
    return NextResponse.json(
      { error: 'Ocurrió un error inesperado. Intenta de nuevo en unos minutos.' },
      { status: 500 }
    )
  }
}
