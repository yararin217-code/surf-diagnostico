import DiagnosticoForm from '@/components/DiagnosticoForm'

export const metadata = {
  title: '¿Qué surfista eres en tu casa? | Yara Moreno: The Cool Mom',
}

export default function DiagnosticoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e8f9f9] via-white to-[#f0fafa]">
      <DiagnosticoForm />
    </main>
  )
}
