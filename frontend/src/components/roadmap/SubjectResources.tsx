'use client';

import { useEffect, useState } from 'react';
import type { SubjectResource } from '@/services/api';
import {
  RESOURCE_SEEN_EVENT,
  readSeenResourceUrls,
  setResourceSeen,
} from '@/lib/resourceSeen';

type SubjectResourcesProps = {
  resources: SubjectResource[];
};

const KIND_LABELS: Record<string, string> = {
  video: 'Vídeo',
  article: 'Leitura',
};

/**
 * Vídeos e leituras de outros sites. O link abre em outra aba; marcar como
 * visto apenas registra a URL no localStorage deste navegador.
 */
export default function SubjectResources({ resources }: SubjectResourcesProps) {
  const [seen, setSeen] = useState<Set<string>>(new Set());

  useEffect(() => {
    const sync = () => setSeen(readSeenResourceUrls());
    sync();
    window.addEventListener(RESOURCE_SEEN_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(RESOURCE_SEEN_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  if (resources.length === 0) return null;

  return (
    <section className="resources" aria-labelledby="resources-title">
      <div className="row sp" style={{ alignItems: 'baseline' }}>
        <h2 id="resources-title">Recursos externos</h2>
        <span className="chip n">{resources.length}</span>
      </div>
      <p className="small muted" style={{ margin: '0 0 10px' }}>
        Vídeos e leituras de outros sites. O que você marcar como visto fica
        salvo neste navegador.
      </p>
      <ul className="res-list">
        {resources.map((resource) => {
          const isSeen = seen.has(resource.url);
          return (
            <li className="res" key={resource.url}>
              <span className={`chip ${resource.kind === 'video' ? '' : 'n'}`}>
                {KIND_LABELS[resource.kind] ?? 'Leitura'}
              </span>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="res-link"
              >
                {resource.title}
                <span aria-hidden="true"> ↗</span>
              </a>
              <button
                type="button"
                className={`btn o sm res-check${isSeen ? ' seen' : ''}`}
                aria-pressed={isSeen}
                onClick={() => setResourceSeen(resource.url, !isSeen)}
              >
                {isSeen ? 'Visto ✓' : 'Marcar como visto'}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
