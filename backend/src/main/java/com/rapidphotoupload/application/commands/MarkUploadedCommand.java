package com.rapidphotoupload.application.commands;

import java.util.UUID;

public record MarkUploadedCommand(UUID photoId) {
}

