package com.aprender.contentimporter;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.LinkedHashMap;
import java.util.Map;

import org.yaml.snakeyaml.LoaderOptions;
import org.yaml.snakeyaml.Yaml;
import org.yaml.snakeyaml.constructor.SafeConstructor;
import org.yaml.snakeyaml.error.YAMLException;

/**
 * Carrega YAML de conteudo com limites explicitos (SEC-05). O conteudo e
 * versionado, mas pode virar contribuicao externa; por isso usamos
 * SafeConstructor (sem tags arbitrarias), sem chaves duplicadas e com limite
 * de tamanho, aninhamento e aliases.
 */
public final class YamlLoader {

    static final int MAX_CODE_POINTS = 2_000_000;
    static final int MAX_NESTING_DEPTH = 50;
    static final int MAX_ALIASES = 10;

    private YamlLoader() {
    }

    public static Map<String, Object> loadMap(Path path) throws IOException {
        Object loaded;
        try (InputStream is = Files.newInputStream(path)) {
            loaded = create().load(is);
        } catch (YAMLException e) {
            throw new IllegalArgumentException(
                    "YAML invalido em " + path + ": " + e.getMessage(), e);
        }
        if (!(loaded instanceof Map<?, ?> map)) {
            throw new IllegalArgumentException(
                    "YAML em " + path + " deve ter um objeto no nivel superior");
        }
        Map<String, Object> result = new LinkedHashMap<>();
        for (Map.Entry<?, ?> entry : map.entrySet()) {
            if (!(entry.getKey() instanceof String key)) {
                throw new IllegalArgumentException(
                        "Chave YAML nao textual em " + path + ": " + entry.getKey());
            }
            result.put(key, entry.getValue());
        }
        return result;
    }

    static Yaml create() {
        LoaderOptions options = new LoaderOptions();
        options.setAllowDuplicateKeys(false);
        options.setAllowRecursiveKeys(false);
        options.setMaxAliasesForCollections(MAX_ALIASES);
        options.setNestingDepthLimit(MAX_NESTING_DEPTH);
        options.setCodePointLimit(MAX_CODE_POINTS);
        return new Yaml(new SafeConstructor(options));
    }
}
