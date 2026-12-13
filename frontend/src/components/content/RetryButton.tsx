'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';

type RetryButtonProps = {
  label?: string;
};

export default function RetryButton({
  label = 'Tentar novamente',
}: RetryButtonProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      className="btn"
      disabled={pending}
      onClick={() => startTransition(() => router.refresh())}
    >
      {pending ? 'Carregando…' : label}
    </button>
  );
}
