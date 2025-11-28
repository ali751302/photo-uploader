package com.rapidphotoupload.application.commands.handlers;

import com.rapidphotoupload.application.commands.DeletePhotoCommand;
import com.rapidphotoupload.application.services.PresignedUrlService;
import com.rapidphotoupload.domain.events.EventType;
import com.rapidphotoupload.domain.events.PhotoEvent;
import com.rapidphotoupload.domain.events.PhotoEventRepository;
import com.rapidphotoupload.domain.photo.PhotoRepository;
import org.springframework.stereotype.Service;

@Service
public class DeletePhotoCommandHandler {
    private final PhotoRepository photoRepository;
    private final PresignedUrlService presignedUrlService;
    private final PhotoEventRepository eventRepository;

    public DeletePhotoCommandHandler(PhotoRepository photoRepository,
                                     PresignedUrlService presignedUrlService,
                                     PhotoEventRepository eventRepository) {
        this.photoRepository = photoRepository;
        this.presignedUrlService = presignedUrlService;
        this.eventRepository = eventRepository;
    }

    public void handle(DeletePhotoCommand command) {
        var photo = photoRepository.findById(command.photoId())
                .orElseThrow(() -> new IllegalArgumentException("Photo not found"));

        // Create deletion event before deleting (continue even if this fails)
        try {
            eventRepository.save(PhotoEvent.of(photo.getPhotoId(), EventType.DELETED,
                    "Photo deleted: " + photo.getMetadata().getFileName()));
        } catch (Exception e) {
            // Log error but continue with deletion
            System.err.println("Failed to create deletion event: " + e.getMessage());
        }

        // Delete from MinIO
        try {
            presignedUrlService.deleteObject(photo.getObjectKey().getValue());
        } catch (Exception e) {
            // Log error but continue with database deletion
            System.err.println("Failed to delete object from MinIO: " + e.getMessage());
        }

        // Delete from database
        photoRepository.deleteById(command.photoId());
    }
}

