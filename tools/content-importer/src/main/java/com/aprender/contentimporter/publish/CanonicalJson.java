package com.aprender.contentimporter.publish;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * JSON canônico: chaves de objetos ordenadas recursivamente para que o mesmo
 * conteúdo semântico produza sempre o mesmo checksum/hash.
 */
public final class CanonicalJson {

    private CanonicalJson() {
    }

    public static String of(ObjectMapper mapper, Object value) {
        JsonNode node = value instanceof JsonNode jsonNode ? jsonNode : mapper.valueToTree(value);
        StringBuilder out = new StringBuilder();
        write(node, out);
        return out.toString();
    }

    private static void write(JsonNode node, StringBuilder out) {
        if (node == null || node.isNull()) {
            out.append("null");
            return;
        }
        if (node.isObject()) {
            List<Map.Entry<String, JsonNode>> entries = new ArrayList<>(node.properties());
            entries.sort(Comparator.comparing(Map.Entry::getKey));
            out.append('{');
            for (int i = 0; i < entries.size(); i++) {
                if (i > 0) {
                    out.append(',');
                }
                Map.Entry<String, JsonNode> entry = entries.get(i);
                out.append(quote(entry.getKey())).append(':');
                write(entry.getValue(), out);
            }
            out.append('}');
            return;
        }
        if (node.isArray()) {
            out.append('[');
            List<JsonNode> items = new ArrayList<>();
            node.valueStream().forEach(items::add);
            for (int i = 0; i < items.size(); i++) {
                if (i > 0) {
                    out.append(',');
                }
                write(items.get(i), out);
            }
            out.append(']');
            return;
        }
        out.append(node.toString());
    }

    private static String quote(String value) {
        StringBuilder out = new StringBuilder("\"");
        for (char c : value.toCharArray()) {
            switch (c) {
                case '"' -> out.append("\\\"");
                case '\\' -> out.append("\\\\");
                case '\n' -> out.append("\\n");
                case '\r' -> out.append("\\r");
                case '\t' -> out.append("\\t");
                default -> {
                    if (c < 0x20) {
                        out.append(String.format("\\u%04x", (int) c));
                    } else {
                        out.append(c);
                    }
                }
            }
        }
        return out.append('"').toString();
    }

    public static Map<String, Object> object() {
        return new LinkedHashMap<>();
    }
}
