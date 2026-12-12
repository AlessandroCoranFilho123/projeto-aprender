package com.aprender.backend;

import com.aprender.backend.support.EmbeddedPostgresSupport;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

@SpringBootTest
class SchemaLoadTest {

    @DynamicPropertySource
    static void postgresProperties(DynamicPropertyRegistry registry) {
        EmbeddedPostgresSupport.register(registry);
    }

    @Test
    void contextLoads() {
        // apenas verifica que o contexto Spring sobe com as entidades e migrations
    }
}
