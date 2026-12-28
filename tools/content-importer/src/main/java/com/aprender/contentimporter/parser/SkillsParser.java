package com.aprender.contentimporter.parser;

import com.aprender.contentimporter.YamlLoader;
import com.aprender.contentimporter.model.ContentPack;
import com.aprender.contentimporter.model.ResourceDef;
import com.aprender.contentimporter.model.SkillDef;

import java.io.IOException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * Lê skills.yml sem validar regras globais.
 */
public final class SkillsParser {

    private SkillsParser() {
    }

    public static ContentPack parse(Path path) throws IOException {
        Map<String, Object> raw = YamlLoader.loadMap(path);
        ContentPack pack = new ContentPack();
        pack.setDiscipline(YamlValues.asString(raw.get("discipline")));
        pack.setSubject(YamlValues.asString(raw.get("subject")));
        pack.setTitle(YamlValues.asString(raw.get("title")));
        pack.setDescription(YamlValues.asString(raw.get("description")));
        pack.setOrderIndex(YamlValues.orderIndex(raw.get("order_index"), path, "subject"));

        Object resourcesRaw = raw.get("resources");
        if (resourcesRaw != null) {
            if (!(resourcesRaw instanceof List<?> resourceList)) {
                throw new IllegalArgumentException(
                        "Campo 'resources' deve ser uma lista em " + path);
            }
            List<ResourceDef> resources = new ArrayList<>();
            for (Object item : resourceList) {
                Map<String, Object> resourceRaw = YamlValues.asMap(item, path, "resource");
                ResourceDef resource = new ResourceDef();
                resource.setTitle(YamlValues.asString(resourceRaw.get("title")));
                resource.setUrl(YamlValues.asString(resourceRaw.get("url")));
                resource.setKind(YamlValues.asString(resourceRaw.get("kind")));
                resources.add(resource);
            }
            pack.setResources(resources);
        }

        if (!(raw.get("skills") instanceof List<?> skillList)) {
            throw new IllegalArgumentException("Campo 'skills' ausente ou invalido em " + path);
        }

        List<SkillDef> skills = new ArrayList<>();
        for (Object item : skillList) {
            Map<String, Object> skillRaw = YamlValues.asMap(item, path, "skill");
            SkillDef skill = new SkillDef();
            skill.setId(YamlValues.asString(skillRaw.get("id")));
            skill.setName(YamlValues.asString(skillRaw.get("name")));
            skill.setDescription(YamlValues.asString(skillRaw.get("description")));
            skill.setOrderIndex(YamlValues.orderIndex(
                    skillRaw.get("order_index"), path, "skill " + skill.getId()));
            Object prerequisites = skillRaw.get("prerequisites");
            if (prerequisites != null) {
                skill.setPrerequisites(YamlValues.asStringList(
                        prerequisites, path, "prerequisites de " + skill.getId()));
            }
            Object skillResourcesRaw = skillRaw.get("resources");
            if (skillResourcesRaw != null) {
                if (!(skillResourcesRaw instanceof List<?> skillResourceList)) {
                    throw new IllegalArgumentException(
                            "Campo 'resources' da skill deve ser uma lista em " + path);
                }
                List<ResourceDef> skillResources = new ArrayList<>();
                for (Object resourceItem : skillResourceList) {
                    Map<String, Object> resourceRaw = YamlValues.asMap(resourceItem, path, "resource");
                    ResourceDef resource = new ResourceDef();
                    resource.setTitle(YamlValues.asString(resourceRaw.get("title")));
                    resource.setUrl(YamlValues.asString(resourceRaw.get("url")));
                    resource.setKind(YamlValues.asString(resourceRaw.get("kind")));
                    skillResources.add(resource);
                }
                skill.setResources(skillResources);
            }
            skills.add(skill);
        }
        pack.setSkills(skills);
        return pack;
    }
}
