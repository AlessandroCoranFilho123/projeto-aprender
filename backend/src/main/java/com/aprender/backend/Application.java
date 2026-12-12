package com.aprender.backend;

import com.aprender.backend.config.DatabaseUrlNormalizer;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Application {

    public static void main(String[] args) {
        DatabaseUrlNormalizer.applyEnvironmentOverride();
        SpringApplication.run(Application.class, args);
    }

}
