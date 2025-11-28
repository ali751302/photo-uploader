package com.rapidphotoupload.infrastructure.api.dto;

import java.util.UUID;

public record InitUploadResponse(UUID photoId, String presignedUrl) {
}

