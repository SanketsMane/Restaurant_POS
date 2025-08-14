package com.milinda.pos.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.config.AbstractMongoClientConfiguration;
import org.springframework.data.mongodb.core.convert.MongoCustomConversions;

import java.util.Collections;

@Configuration
public class MongoConfig extends AbstractMongoClientConfiguration {

    @Override
    protected String getDatabaseName() {
        return "restaurant_pos";
    }

    @Override
    @Bean
    public MongoCustomConversions customConversions() {
        // Return empty conversions to avoid Vector converter warnings
        return new MongoCustomConversions(Collections.emptyList());
    }
}
