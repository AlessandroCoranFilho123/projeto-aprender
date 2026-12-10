import { api } from '@/services/api';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import { Subject } from '@/services/api';

export default async function SubjectsPage() {
  const subjects: Subject[] = await api.listSubjects();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Temas de estudo</h1>
          <p className="text-slate-600">
            Escolha um tema para começar. O conteúdo é versionado em Git e servido pelo backend.
          </p>
        </div>
        <Link href="/" className="btn-ghost">
          ← Voltar ao início
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {subjects.map((subject) => (
          <Card key={subject.id} className="card-hover" onClick={() => {}}>
            <Link
              href={`/subjects/${subject.id}`}
              className="block h-full"
            >
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-aprender-600"></span>
                  <span className="text-xs font-semibold text-aprender-600 uppercase tracking-wider">
                    {subject.discipline}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 mb-2">
                  {subject.title}
                </h2>
                <p className="text-sm text-slate-600 line-clamp-2">
                  Explore as habilidades e lições deste tema.
                </p>
              </div>
              <div className="px-6 py-4 border-t border-slate-100 bg-slate-50">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Acessar tema
                </span>
              </div>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}