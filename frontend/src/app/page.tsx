import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-0">
      {/* Hero */}
      <div className="bg-aprender-600 rounded-2xl p-8 md:p-12 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-aprender-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            <div className="md:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold mb-6 border border-white/20 backdrop-blur-sm">
                Fase 3 — Fatia vertical de estudo
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Estude com métodos<br />
                com base em evidências
              </h1>
              <p className="text-aprender-100 text-lg mb-8 max-w-md leading-relaxed">
                Aprender+ é uma plataforma pública de estudos. Você estuda a teoria,
                pratica com questões e recebe correção — sempre no servidor, sem expor
                o gabarito antes da sua tentativa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/subjects"
                  className="btn-primary text-lg px-8 py-3"
                >
                  Começar a estudar →
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 bg-white/10 rounded-xl backdrop-blur-md border border-white/20 p-6">
              <h3 className="font-semibold text-aprender-100 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-aprender-500 text-white flex items-center justify-center text-sm">3</span>
                O que você encontra hoje
              </h3>
              <ul className="space-y-3 text-sm text-aprender-200">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-aprender-400 rounded-full"></span>
                  Roadmap de habilidades com pré-requisitos
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-aprender-400 rounded-full"></span>
                  Lições em Markdown + LaTeX (KaTeX)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-aprender-400 rounded-full"></span>
                  Questões: múltipla escolha, verdadeiro/falso, numérica
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-aprender-400 rounded-full"></span>
                  Correção sempre no servidor
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Como funciona */}
      <section className="mt-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Como funciona</h2>
          <p className="text-slate-600">Três passos para dominar cada habilidade</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              number: '1',
              title: 'Escolha uma habilidade',
              desc: 'Siga o roadmap de pré-requisitos. Cada habilidade desbloqueia a próxima.',
            },
            {
              number: '2',
              title: 'Estude a teoria',
              desc: 'Leia a lição com exemplos resolvidos, renderizada em Markdown + LaTeX.',
            },
            {
              number: '3',
              title: 'Pratique e corrija',
              desc: 'Responda questões e receba correção e explicação no servidor.',
            },
          ].map((step, i) => (
            <Card key={i} className="text-center p-6">
              <div className="w-10 h-10 bg-aprender-50 text-aprender-600 rounded-lg flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

import Card from '@/components/ui/Card';