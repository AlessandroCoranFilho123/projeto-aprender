export default function Loading() {
  return (
    <div className="card" aria-busy="true" aria-live="polite">
      <span className="skeleton title" aria-hidden="true" />
      <span className="skeleton line" aria-hidden="true" />
      <span className="skeleton line short" aria-hidden="true" />
      <span className="sr-only">Carregando…</span>
    </div>
  );
}
