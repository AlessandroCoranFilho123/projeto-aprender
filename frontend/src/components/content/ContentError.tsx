import RetryButton from '@/components/content/RetryButton';

type ContentErrorProps = {
  message: string;
  title?: string;
  showRetry?: boolean;
};

/**
 * Estado de indisponibilidade do conteudo. Diferente de lista vazia: aqui a
 * API falhou ou respondeu algo invalido (ADR-0018).
 */
export default function ContentError({
  message,
  title = 'Conteúdo indisponível',
  showRetry = true,
}: ContentErrorProps) {
  return (
    <div className="card empty" role="alert">
      <h2>{title}</h2>
      <p>{message}</p>
      {showRetry ? <RetryButton /> : null}
    </div>
  );
}
