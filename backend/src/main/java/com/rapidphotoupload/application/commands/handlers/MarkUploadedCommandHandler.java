package com.rapidphotoupload.application.commands.handlers;

import com.rapidphotoupload.application.commands.MarkUploadedCommand;
import com.rapidphotoupload.domain.events.EventType;
import com.rapidphotoupload.domain.events.PhotoEvent;
import com.rapidphotoupload.domain.events.PhotoEventRepository;
import com.rapidphotoupload.domain.photo.PhotoRepository;
import org.springframework.stereotype.Service;

@Service
public class MarkUploadedCommandHandler {
    private final PhotoRepository photoRepository;
    private final PhotoEventRepository eventRepository;

    public MarkUploadedCommandHandler(PhotoRepository photoRepository,
                                      PhotoEventRepository eventRepository) {
        this.photoRepository = photoRepository;
        this.eventRepository = eventRepository;
    }

    public void handle(MarkUploadedCommand command) {
        var photo = photoRepository.findById(command.photoId())
                .orElseThrow(() -> new IllegalArgumentException("Photo not found"));

        photo.markUploaded();
        photoRepository.save(photo);

        eventRepository.save(PhotoEvent.of(photo.getPhotoId(), EventType.UPLOADED,
                "Upload complete"));
    }
}

