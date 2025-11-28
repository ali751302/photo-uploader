package com.rapidphotoupload.infrastructure.api.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record InitUploadRequest(
        @NotBlank String fileName,
        @Min(0) long size
) {
}

