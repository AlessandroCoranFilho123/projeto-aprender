package com.aprender.contentimporter.parser;

import com.aprender.contentimporter.model.LessonDef;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Lê uma lição Markdown com front matter. `skill:` é obrigatório e não há
 * fallback posicional (ADR-0014); a referência é validada globalmente.
 */
public final class LessonParser {

    private static final Pattern FRONT_MATTER =
            Pattern.compile("\\A---\\s*\\n(.*?)\\n---\\s*\\n", Pattern.DOTALL);

    private LessonParser() {
    }

    public static LessonDef parse(Path lessonFile, int orderIndex) throws IOException {
        String raw = Files.readString(lessonFile, StandardCharsets.UTF_8)
                .replace("\uFEFF", "")
                .replace("\r\n", "\n");
        String title = deriveTitleFromFileName(lessonFile.getFileName().toString());
        String skillCode = null;

        Matcher matcher = FRONT_MATTER.matcher(raw);
        if (matcher.find()) {
            for (String line : matcher.group(1).split("\n")) {
                int colon = line.indexOf(':');
                if (colon < 0) {
                    continue;
                }
                String key = line.substring(0, colon).trim();
                String value = line.substring(colon + 1).trim();
                if (value.length() >= 2
                        && ((value.startsWith("\"") && value.endsWith("\""))
                        || (value.startsWith("'") && value.endsWith("'")))) {
                    value = value.substring(1, value.length() - 1);
                }
                value = value.replace("\\\"", "\"").replace("\\\\", "\\");
                if (key.equals("title") && !value.isBlank()) {
                    title = value;
                }
                if (key.equals("skill") && !value.isBlank()) {
                    skillCode = value;
                }
            }
            raw = raw.substring(matcher.end());
        }

        return new LessonDef(title, skillCode, raw.stripLeading(), orderIndex,
                lessonFile.toString());
    }

    private static String deriveTitleFromFileName(String fileName) {
        String name = fileName.endsWith(".md")
                ? fileName.substring(0, fileName.length() - 3)
                : fileName;
        name = name.replaceAll("^\\d+[-_]", "");
        String[] parts = name.split("[-_]");
        StringBuilder title = new StringBuilder();
        for (String part : parts) {
            if (!part.isEmpty()) {
                title.append(Character.toUpperCase(part.charAt(0)))
                        .append(part.substring(1))
                        .append(' ');
            }
        }
        return title.toString().trim();
    }
}
