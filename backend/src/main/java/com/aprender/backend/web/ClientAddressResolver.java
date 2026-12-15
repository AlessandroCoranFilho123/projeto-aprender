package com.aprender.backend.web;

import java.net.InetAddress;
import java.net.UnknownHostException;
import java.util.Locale;

/**
 * Resolve o identificador de cliente usado pelo rate limit.
 *
 * Regras, em ordem:
 * <ol>
 *   <li>Com {@code trustForwardedFor=true} e um cabeçalho {@code X-Forwarded-For}
 *       presente, usa a <strong>última</strong> entrada (a acrescentada pelo proxy
 *       mais próximo da aplicação — em produção, a Render). Entradas anteriores
 *       são controladas pelo cliente e não são confiáveis.</li>
 *   <li>Fora desse caso, usa o endereço do peer TCP ({@code getRemoteAddr()}).</li>
 * </ol>
 *
 * Endereços IPv6 são agregados por /64: trocar o endereço dentro do mesmo bloco
 * (cliente com privacidade por rotação) não abre uma janela nova por endereço.
 * Endereços IPv4 mapeados em IPv6 (::ffff:a.b.c.d) são normalizados para IPv4.
 * Entrada inválida cai no peer; nunca lança.
 *
 * Não depende de como o container/proxy preencheu o cabeçalho: a última entrada
 * é a única adicionada por quem está do lado de cá do proxy, então falsificar as
 * demais não muda o identificador.
 */
final class ClientAddressResolver {

    private final boolean trustForwardedFor;

    ClientAddressResolver(boolean trustForwardedFor) {
        this.trustForwardedFor = trustForwardedFor;
    }

    String resolve(String remoteAddr, String xForwardedFor) {
        if (trustForwardedFor) {
            String candidate = rightmostToken(xForwardedFor);
            String normalized = candidate == null ? null : normalize(candidate);
            if (normalized != null) {
                return normalized;
            }
        }
        String fromPeer = remoteAddr == null ? "" : remoteAddr.trim();
        String normalized = normalize(fromPeer);
        return normalized != null ? normalized : "unknown";
    }

    private static String rightmostToken(String header) {
        if (header == null) {
            return null;
        }
        int end = header.length();
        // Remove espaços finais; ignora entradas vazias no fim ("1.2.3.4, ").
        while (end > 0 && Character.isWhitespace(header.charAt(end - 1))) {
            end--;
        }
        if (end == 0) {
            return null;
        }
        int comma = header.lastIndexOf(',', end - 1);
        String token = header.substring(comma + 1, end).trim();
        if (token.isEmpty()) {
            return null;
        }
        // IPv6 entre colchetes, com ou sem porta: "[2001:db8::1]" ou "[::1]:1234".
        if (token.startsWith("[")) {
            int close = token.indexOf(']');
            if (close > 1) {
                token = token.substring(1, close);
            }
        } else {
            // host:porta (apenas IPv4): um único ':' indica porta anexada.
            int firstColon = token.indexOf(':');
            if (firstColon > 0 && firstColon == token.lastIndexOf(':')) {
                token = token.substring(0, firstColon);
            }
        }
        return token;
    }

    private static String normalize(String value) {
        try {
            InetAddress address = InetAddress.getByName(value);
            byte[] raw = address.getAddress();
            if (raw.length == 4) {
                return dottedQuad(raw, 0);
            }
            // ::ffff:a.b.c.d -> forma IPv4
            if (isIpv4Mapped(raw)) {
                return dottedQuad(raw, 12);
            }
            // IPv6 aggregado por /64: os quatro primeiros hextetos bastam.
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < 8; i += 2) {
                int hextet = ((raw[i] & 0xff) << 8) | (raw[i + 1] & 0xff);
                sb.append(Integer.toHexString(hextet));
                if (i < 6) {
                    sb.append(':');
                }
            }
            return sb.toString().toLowerCase(Locale.ROOT) + "::/64";
        } catch (UnknownHostException | IllegalArgumentException e) {
            return null;
        }
    }

    private static boolean isIpv4Mapped(byte[] raw) {
        if (raw.length != 16) {
            return false;
        }
        for (int i = 0; i < 10; i++) {
            if (raw[i] != 0) {
                return false;
            }
        }
        return raw[10] == (byte) 0xff && raw[11] == (byte) 0xff;
    }

    private static String dottedQuad(byte[] raw, int offset) {
        return (raw[offset] & 0xff) + "." + (raw[offset + 1] & 0xff) + "."
                + (raw[offset + 2] & 0xff) + "." + (raw[offset + 3] & 0xff);
    }
}
