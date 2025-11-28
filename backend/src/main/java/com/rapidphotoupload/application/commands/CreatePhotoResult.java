package com.rapidphotoupload.application.commands;

import java.util.UUID;

public record CreatePhotoResult(UUID photoId, String presignedUrl) {
}

