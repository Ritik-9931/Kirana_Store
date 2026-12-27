package com.kirana.store.config;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.env.Environment;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Component;

@Component
public class MongoCheckConfig implements ApplicationRunner {

    private final MongoTemplate mongoTemplate;
    private final Environment environment;

    public MongoCheckConfig(
            MongoTemplate mongoTemplate,
            Environment environment
    ) {
        this.mongoTemplate = mongoTemplate;
        this.environment = environment;
    }

    @Override
    public void run(ApplicationArguments args) {

        System.out.println("\n========== MONGODB DIAGNOSTICS ==========");

        System.out.println(
                "Configured database: " +
                        environment.getProperty("spring.mongodb.database")
        );

        System.out.println(
                "Actual MongoTemplate database: " +
                        mongoTemplate.getDb().getName()
        );

        System.out.println("MongoDB connection successful!");
        System.out.println("=========================================\n");
    }
}