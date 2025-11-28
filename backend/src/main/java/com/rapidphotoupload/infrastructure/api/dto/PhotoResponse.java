package com.rapidphotoupload.infrastructure.api.dto;

import com.rapidphotoupload.application.services.PresignedUrlService;
import com.rapidphotoupload.domain.photo.Photo;
import com.rapidphotoupload.domain.photo.PhotoStatus;

import java.time.Instant;
import java.util.UUID;

public record PhotoResponse(
        UUID photoId,
        String fileName,
        long size,
        String objectKey,
        PhotoStatus status,
        int uploadProgress,
        String viewUrl,
        Instant createdAt,
        Instant updatedAt
) {
    public static PhotoResponse from(Photo photo, PresignedUrlService presignedUrlService) {
        return new PhotoResponse(
                photo.getPhotoId(),
                photo.getMetadata().getFileName(),
                photo.getMetadata().getSize(),
                photo.getObjectKey().getValue(),
                photo.getStatus(),
                photo.getUploadProgress(),
                presignedUrlService.createViewUrl(photo.getObjectKey().getValue()),
                photo.getCreatedAt(),
                photo.getUpdatedAt()
        );
    }
}

