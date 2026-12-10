import { api } from '@/services/api';
import Link from 'next/link';
import { Subject } from '@/services/api';

export default async function SubjectsPage() {
  const subjects: Subject[] = await api.listSubjects();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <h1 className="text-3xl font-bold mb-6">Temas de estudo</h1>
      <p className="text-slate-600 mb-8">
        Escolha um tema para começar. O conteúdo é versionado em Git e servido pelo backend.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((subject) => (
          <Link
            key={subject.id}
            href={`/subjects/${subject.id}`}
            className="group block p-6 bg-white rounded-xl border border-slate-200 hover:border-aprender-500 hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold text-slate-900 group-hover:text-aprender-600">
              {subject.title}
            </h2>
            <p className="text-sm text-slate-500 mt-2">{subject.discipline}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}