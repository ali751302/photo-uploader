package com.rapidphotoupload.infrastructure.config;

import com.rapidphotoupload.application.services.ObjectKeyFactory;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class UuidObjectKeyFactory implements ObjectKeyFactory {
    @Override
    public String buildKey(String fileName) {
        var sanitizedName = fileName.replaceAll("\\s+", "-").toLowerCase();
        return "%s-%s".formatted(UUID.randomUUID(), sanitizedName);
    }
}

