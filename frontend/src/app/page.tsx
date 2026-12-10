import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50 text-slate-900">
      <div className="max-w-md text-center animate-bounce-in">
        <h1 className="text-3xl font-bold mb-2">Aprender+</h1>
        <p className="text-slate-600 mb-6">
          Plataforma de estudos orientada por métodos de aprendizagem com base em evidências.
        </p>
        <p className="text-lg mb-8">
          Bem-vindo à Fase 3 — Fatia vertical de estudo. Estude a teoria, responda questões e veja a correção.
        </p>
        <Link
          href="/subjects"
          className="inline-flex items-center gap-2 px-6 py-3 bg-aprender-600 text-white rounded-lg text-lg font-semibold hover:bg-aprender-700 transition shadow-lg"
        >
          Começar a estudar →
        </Link>
      </div>
    </main>
  );
}