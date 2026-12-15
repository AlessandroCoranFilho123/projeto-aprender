#!/usr/bin/env bash
# Executa um comando Maven com backoff exponencial apenas para falhas de rede
# transientes (ex.: rate limit HTTP 429 do Maven Central em IPs compartilhados
# de CI — mesmo problema tratado no build das imagens Docker pelo commit
# 5270a99). Falhas reais (compilação, testes, SpotBugs) encerram na hora,
# sem retry, para não esconder erro nem queimar minutos de runner.
#
# Uso: bash .github/scripts/mvn-with-retry.sh <args do mvn...>
set -uo pipefail

max_attempts=6
delay=15
max_delay=180
attempt=1
log="$(mktemp)"
trap 'rm -f "$log"' EXIT

# Assinaturas de falha de rede/infra que valem retry.
network_failure_re='status code: 429|Could not transfer|Could not resolve|Non-resolvable|Connection reset|Connection timed out|Read timed out|No route to host|Temporary failure in name resolution|status code: 50[0234]'

while :; do
  echo "mvn (tentativa ${attempt}/${max_attempts}): $*"
  if "$@" 2>&1 | tee "$log"; then
    exit 0
  fi
  status="${PIPESTATUS[0]}"
  if [ "$attempt" -ge "$max_attempts" ]; then
    echo "Comando falhou apos ${max_attempts} tentativas (codigo ${status})." >&2
    exit "$status"
  fi
  if ! grep -qE "$network_failure_re" "$log"; then
    echo "Falha nao parece ser de rede; sem retry." >&2
    exit "$status"
  fi
  echo "Falha transiente de rede detectada; nova tentativa em ${delay}s..." >&2
  sleep "$delay"
  attempt=$((attempt + 1))
  delay=$((delay * 2))
  if [ "$delay" -gt "$max_delay" ]; then
    delay="$max_delay"
  fi
done