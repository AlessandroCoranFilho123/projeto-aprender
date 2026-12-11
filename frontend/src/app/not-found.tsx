import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="card empty">
      <h1>Página não encontrada</h1>
      <p>
        O endereço que você abriu não existe. Volte para o painel e continue
        sua trilha.
      </p>
      <Link href="/" className="btn">
        Voltar ao painel
      </Link>
    </div>
  );
}
