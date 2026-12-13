package com.aprender.contentimporter.parser;

import java.nio.file.Path;
import java.util.List;
import java.util.Map;

/**
 * Utilitários de conversão de valores YAML com mensagens que apontam o arquivo.
 */
final class YamlValues {

    private YamlValues() {
    }

    static Map<String, Object> asMap(Object value, Path path, String context) {
        if (!(value instanceof Map<?, ?> map)) {
            throw new IllegalArgumentException(
                    "Esperado objeto YAML em " + path + " (" + context + "), encontrado: " + value);
        }
        return castMap(map);
    }

    static List<String> asStringList(Object value, Path path, String context) {
        if (!(value instanceof List<?> list)) {
            throw new IllegalArgumentException(
                    "Esperada lista YAML em " + path + " (" + context + "), encontrado: " + value);
        }
        return list.stream()
                .map(item -> {
                    if (!(item instanceof String text)) {
                        throw new IllegalArgumentException(
                                "Esperado texto na lista YAML em " + path + " (" + context
                                        + "), encontrado: " + item);
                    }
                    return text;
                })
                .toList();
    }

    static String asString(Object value) {
        return value == null ? null : value.toString();
    }

    static int orderIndex(Object value, Path path, String context) {
        if (value instanceof Number number) {
            return number.intValue();
        }
        throw new IllegalArgumentException(
                "Campo 'order_index' numerico obrigatorio em " + path + " (" + context + ")");
    }

    private static Map<String, Object> castMap(Map<?, ?> map) {
        @SuppressWarnings("unchecked")
        Map<String, Object> typed = (Map<String, Object>) map;
        return typed;
    }
}
