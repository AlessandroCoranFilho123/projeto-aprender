package com.aprender.contentimporter;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class YamlLoaderTest {

    @TempDir
    Path tempDir;

    @Test
    void loadsSimpleMap() throws Exception {
        Path file = write("skills.yml", """
                discipline: mathematics
                subject: fundamentos
                order_index: 1
                skills:
                  - id: mat.fund.1
                """);

        Map<String, Object> map = YamlLoader.loadMap(file);

        assertEquals("mathematics", map.get("discipline"));
        assertEquals(1, map.get("order_index"));
    }

    @Test
    void rejectsDuplicateKeys() throws Exception {
        Path file = write("duplicado.yml", "a: 1\na: 2\n");

        IllegalArgumentException error = assertThrows(IllegalArgumentException.class,
                () -> YamlLoader.loadMap(file));

        assertTrue(error.getMessage().contains("duplicado.yml"));
    }

    @Test
    void rejectsTopLevelList() throws Exception {
        Path file = write("lista.yml", "- a\n- b\n");

        IllegalArgumentException error = assertThrows(IllegalArgumentException.class,
                () -> YamlLoader.loadMap(file));

        assertTrue(error.getMessage().contains("objeto no nivel superior"));
    }

    @Test
    void rejectsExcessiveNesting() throws Exception {
        String yaml = "raiz: " + "[".repeat(60) + "1" + "]".repeat(60) + "\n";
        Path file = write("profundo.yml", yaml);

        assertThrows(IllegalArgumentException.class, () -> YamlLoader.loadMap(file));
    }

    @Test
    void rejectsAliasBomb() throws Exception {
        StringBuilder yaml = new StringBuilder("base: &b [1]\nlista: [");
        for (int i = 0; i < 20; i++) {
            if (i > 0) {
                yaml.append(", ");
            }
            yaml.append("*b");
        }
        yaml.append("]\n");
        Path file = write("aliases.yml", yaml.toString());

        assertThrows(IllegalArgumentException.class, () -> YamlLoader.loadMap(file));
    }

    @Test
    void rejectsCustomTags() throws Exception {
        Path file = write("tag.yml", "valor: !!javax.script.ScriptEngineManager []\n");

        assertThrows(IllegalArgumentException.class, () -> YamlLoader.loadMap(file));
    }

    private Path write(String name, String content) throws Exception {
        Path file = tempDir.resolve(name);
        Files.writeString(file, content);
        return file;
    }
}
