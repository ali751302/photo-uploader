package com.rapidphotoupload.infrastructure.api.controller;

import com.rapidphotoupload.application.commands.CreatePhotoCommand;
import com.rapidphotoupload.application.commands.DeletePhotoCommand;
import com.rapidphotoupload.application.commands.MarkUploadedCommand;
import com.rapidphotoupload.application.commands.UpdateUploadProgressCommand;
import com.rapidphotoupload.application.commands.handlers.CreatePhotoCommandHandler;
import com.rapidphotoupload.application.commands.handlers.DeletePhotoCommandHandler;
import com.rapidphotoupload.application.commands.handlers.MarkUploadedCommandHandler;
import com.rapidphotoupload.application.commands.handlers.UpdateUploadProgressCommandHandler;
import com.rapidphotoupload.application.queries.GetPhotoQuery;
import com.rapidphotoupload.application.queries.ListPhotosQuery;
import com.rapidphotoupload.application.queries.handlers.GetPhotoQueryHandler;
import com.rapidphotoupload.application.queries.handlers.ListPhotosQueryHandler;
import com.rapidphotoupload.application.services.PresignedUrlService;
import com.rapidphotoupload.infrastructure.api.dto.InitUploadRequest;
import com.rapidphotoupload.infrastructure.api.dto.InitUploadResponse;
import com.rapidphotoupload.infrastructure.api.dto.PhotoResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/photos")
public class PhotoController {

    private final CreatePhotoCommandHandler createPhotoCommandHandler;
    private final MarkUploadedCommandHandler markUploadedCommandHandler;
    private final UpdateUploadProgressCommandHandler updateUploadProgressCommandHandler;
    private final DeletePhotoCommandHandler deletePhotoCommandHandler;
    private final GetPhotoQueryHandler getPhotoQueryHandler;
    private final ListPhotosQueryHandler listPhotosQueryHandler;
    private final PresignedUrlService presignedUrlService;

    public PhotoController(CreatePhotoCommandHandler createPhotoCommandHandler,
                           MarkUploadedCommandHandler markUploadedCommandHandler,
                           UpdateUploadProgressCommandHandler updateUploadProgressCommandHandler,
                           DeletePhotoCommandHandler deletePhotoCommandHandler,
                           GetPhotoQueryHandler getPhotoQueryHandler,
                           ListPhotosQueryHandler listPhotosQueryHandler,
                           PresignedUrlService presignedUrlService) {
        this.createPhotoCommandHandler = createPhotoCommandHandler;
        this.markUploadedCommandHandler = markUploadedCommandHandler;
        this.updateUploadProgressCommandHandler = updateUploadProgressCommandHandler;
        this.deletePhotoCommandHandler = deletePhotoCommandHandler;
        this.getPhotoQueryHandler = getPhotoQueryHandler;
        this.listPhotosQueryHandler = listPhotosQueryHandler;
        this.presignedUrlService = presignedUrlService;
    }

    @PostMapping("/init-upload")
    public InitUploadResponse initUpload(@Valid @RequestBody InitUploadRequest request) {
        var result = createPhotoCommandHandler.handle(new CreatePhotoCommand(request.fileName(), request.size()));
        return new InitUploadResponse(result.photoId(), result.presignedUrl());
    }

    @PostMapping("/{photoId}/complete-upload")
    public ResponseEntity<Void> completeUpload(@PathVariable UUID photoId) {
        markUploadedCommandHandler.handle(new MarkUploadedCommand(photoId));
        return ResponseEntity.accepted().build();
    }

    @PostMapping("/{photoId}/progress")
    public ResponseEntity<Void> updateProgress(@PathVariable UUID photoId,
                                               @RequestParam("progress") int progress) {
        updateUploadProgressCommandHandler.handle(new UpdateUploadProgressCommand(photoId, progress));
        return ResponseEntity.accepted().build();
    }

    @GetMapping
    public List<PhotoResponse> list(@RequestParam(value = "page", defaultValue = "0") int page,
                                    @RequestParam(value = "size", defaultValue = "20") int size) {
        return listPhotosQueryHandler.handle(new ListPhotosQuery(page, size))
                .stream()
                .map(photo -> PhotoResponse.from(photo, presignedUrlService))
                .toList();
    }

    @GetMapping("/{photoId}")
    public PhotoResponse get(@PathVariable UUID photoId) {
        var photo = getPhotoQueryHandler.handle(new GetPhotoQuery(photoId));
        return PhotoResponse.from(photo, presignedUrlService);
    }

    @DeleteMapping("/{photoId}")
    public ResponseEntity<Void> delete(@PathVariable UUID photoId) {
        deletePhotoCommandHandler.handle(new DeletePhotoCommand(photoId));
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> deleteBulk(@RequestBody List<UUID> photoIds) {
        for (UUID photoId : photoIds) {
            try {
                deletePhotoCommandHandler.handle(new DeletePhotoCommand(photoId));
            } catch (Exception e) {
                // Continue deleting other photos even if one fails
                System.err.println("Failed to delete photo " + photoId + ": " + e.getMessage());
            }
        }
        return ResponseEntity.noContent().build();
    }
}

