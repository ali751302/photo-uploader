package com.rapidphotoupload.domain.photo;

import com.rapidphotoupload.domain.photo.value.FileMetadata;
import com.rapidphotoupload.domain.photo.value.ObjectKey;

import java.time.Instant;
import java.util.UUID;

public class Photo {
    private final UUID photoId;
    private final FileMetadata metadata;
    private ObjectKey objectKey;
    private PhotoStatus status;
    private int uploadProgress;
    private Instant createdAt;
    private Instant updatedAt;

    private Photo(UUID photoId, FileMetadata metadata, ObjectKey objectKey, PhotoStatus status,
                  int uploadProgress, Instant createdAt, Instant updatedAt) {
        this.photoId = photoId;
        this.metadata = metadata;
        this.objectKey = objectKey;
        this.status = status;
        this.uploadProgress = uploadProgress;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public static Photo createNew(FileMetadata metadata, ObjectKey objectKey) {
        Instant now = Instant.now();
        return new Photo(UUID.randomUUID(), metadata, objectKey, PhotoStatus.PENDING, 0, now, now);
    }

    public static Photo restore(UUID photoId,
                                FileMetadata metadata,
                                ObjectKey objectKey,
                                PhotoStatus status,
                                int uploadProgress,
                                Instant createdAt,
                                Instant updatedAt) {
        return new Photo(photoId, metadata, objectKey, status, uploadProgress, createdAt, updatedAt);
    }

    public void markUploading() {
        transitionTo(PhotoStatus.UPLOADING);
    }

    public void markUploaded() {
        this.uploadProgress = 100;
        transitionTo(PhotoStatus.UPLOADING);
    }

    public void updateUploadProgress(int progress) {
        if (progress < 0 || progress > 100) {
            throw new IllegalArgumentException("Progress must be between 0 and 100");
        }
        // Transition to UPLOADING when upload starts
        if (this.status == PhotoStatus.PENDING && progress > 0) {
            transitionTo(PhotoStatus.UPLOADING);
        }
        this.uploadProgress = progress;
        this.updatedAt = Instant.now();
    }

    public void markProcessing() {
        transitionTo(PhotoStatus.PROCESSING);
    }

    public void markComplete() {
        transitionTo(PhotoStatus.COMPLETE);
    }

    public void markFailed() {
        transitionTo(PhotoStatus.FAILED);
    }

    private void transitionTo(PhotoStatus newStatus) {
        this.status = newStatus;
        this.updatedAt = Instant.now();
    }

    public UUID getPhotoId() {
        return photoId;
    }

    public FileMetadata getMetadata() {
        return metadata;
    }

    public ObjectKey getObjectKey() {
        return objectKey;
    }

    public PhotoStatus getStatus() {
        return status;
    }

    public int getUploadProgress() {
        return uploadProgress;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}

