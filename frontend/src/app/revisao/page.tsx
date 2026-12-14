import Link from 'next/link';

export const metadata = {
  title: 'Revisão',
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
        <span className="chip n">Em preparação</span>
        <h2 style={{ marginTop: 12 }}>
          A revisão espaçada ainda não está ativa
        </h2>
        <p className="muted">
          Como seus estudos ficam salvos apenas neste navegador, ainda não há
          uma fila de revisão para organizar por aqui. Enquanto isso, o Painel
          aponta onde você mais erra.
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
