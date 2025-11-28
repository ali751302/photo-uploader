package com.rapidphotoupload.application.commands.handlers;

import com.rapidphotoupload.application.commands.UpdateUploadProgressCommand;
import com.rapidphotoupload.domain.events.EventType;
import com.rapidphotoupload.domain.events.PhotoEvent;
import com.rapidphotoupload.domain.events.PhotoEventRepository;
import com.rapidphotoupload.domain.photo.PhotoRepository;
import org.springframework.stereotype.Service;

@Service
public class UpdateUploadProgressCommandHandler {
    private final PhotoRepository photoRepository;
    private final PhotoEventRepository eventRepository;

    public UpdateUploadProgressCommandHandler(PhotoRepository photoRepository,
                                              PhotoEventRepository eventRepository) {
        this.photoRepository = photoRepository;
        this.eventRepository = eventRepository;
    }

    public void handle(UpdateUploadProgressCommand command) {
        var photo = photoRepository.findById(command.photoId())
                .orElseThrow(() -> new IllegalArgumentException("Photo not found"));
        photo.updateUploadProgress(command.progress());
        photoRepository.save(photo);

        eventRepository.save(PhotoEvent.of(photo.getPhotoId(), EventType.UPLOAD_PROGRESS,
                "Upload progress %s%%".formatted(command.progress())));
    }
}

