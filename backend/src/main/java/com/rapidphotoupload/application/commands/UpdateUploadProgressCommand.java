package com.rapidphotoupload.application.commands;

import java.util.UUID;

public record UpdateUploadProgressCommand(UUID photoId, int progress) {
}

