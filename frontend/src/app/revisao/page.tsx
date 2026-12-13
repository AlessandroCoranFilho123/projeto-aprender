import Link from 'next/link';

export const metadata = {
  title: 'Revisão · Projeto Aprender',
};

export default function ReviewPage() {
  return (
    <div>
      <h1>Revisão</h1>
      <p className="lead">
        Itens no ponto de serem esquecidos. Quanto melhor você lembra, maior o
        intervalo até a próxima revisão.
      </p>

      <div className="card narrow pad-lg">
        <span className="chip a">Planejado para a Fase 4</span>
        <h2 style={{ marginTop: 12 }}>
          A revisão espaçada ainda não está ativa
        </h2>
        <p className="muted">
          A v1 não tem login: o progresso fica apenas no navegador, sem uma
          conta para sincronizar uma fila SM-2 entre dispositivos. Por isso a
          revisão fica para depois, junto com a decisão de autenticação.
        </p>
        <p className="muted">
          Enquanto isso, o Painel já mostra seus pontos fracos com base nas
          tentativas locais, e o Histórico guarda o resultado das sessões.
        </p>
        <div className="row" style={{ marginTop: 16 }}>
          <Link href="/praticar" className="btn">
            Praticar agora
          </Link>
          <Link href="/subjects" className="btn o">
            Ver trilha
          </Link>
        </div>
      </div>
    </div>
  );
}
