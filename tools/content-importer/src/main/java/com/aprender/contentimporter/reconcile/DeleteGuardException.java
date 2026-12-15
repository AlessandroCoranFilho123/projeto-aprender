package com.aprender.contentimporter.reconcile;

import java.util.List;

/**
 * Sinaliza que a importação foi recusada pelo retentor de remoções em massa.
 * Mensagem própria para o CLI poder distinguir de um erro de banco ou de
 * validação e não registrar uma publicação.
 */
public class DeleteGuardException extends RuntimeException {

    private final List<String> problems;

    public DeleteGuardException(List<String> problems) {
        super("Importacao recusada pelo retentor de remocoes: " + String.join("; ", problems)
                + ". Se a remocao for intencional, rode de novo com "
                + "--max-delete-percent=NN (0-100) ou --allow-empty-snapshot, "
                + "ou use --plan para apenas simular.");
        this.problems = List.copyOf(problems);
    }

    public List<String> problems() {
        return problems;
    }
}
