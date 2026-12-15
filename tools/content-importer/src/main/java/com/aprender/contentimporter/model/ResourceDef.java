package com.aprender.contentimporter.model;

/**
 * Recurso externo de estudo de um tema. O importador não baixa o conteúdo:
 * apenas valida e publica o link, que é aberto em outra aba no navegador.
 */
public class ResourceDef {

    private String title;
    private String url;
    private String kind;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getKind() { return kind; }
    public void setKind(String kind) { this.kind = kind; }
}
