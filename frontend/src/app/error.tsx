'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error('Erro ao renderizar a página', error);
  }, [error]);

  return (
    <div className="card" role="alert">
      <h1>Algo deu errado</h1>
      <p className="muted">
        Não conseguimos carregar esta página agora. Tente novamente; se o
        problema persistir, volte ao painel.
      </p>
      <div className="row" style={{ marginTop: 16 }}>
        <button type="button" className="btn" onClick={() => retry()}>
          Tentar novamente
        </button>
        <Link href="/" className="btn o">
          Voltar ao painel
        </Link>
      </div>
    </div>
  );
}
