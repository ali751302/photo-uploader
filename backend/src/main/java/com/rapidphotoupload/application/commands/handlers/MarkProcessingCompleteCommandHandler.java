package com.rapidphotoupload.application.commands.handlers;

import com.rapidphotoupload.application.commands.MarkProcessingCompleteCommand;
import com.rapidphotoupload.domain.events.EventType;
import com.rapidphotoupload.domain.events.PhotoEvent;
import com.rapidphotoupload.domain.events.PhotoEventRepository;
import com.rapidphotoupload.domain.photo.PhotoRepository;
import org.springframework.stereotype.Service;

@Service
public class MarkProcessingCompleteCommandHandler {
    private final PhotoRepository photoRepository;
    private final PhotoEventRepository eventRepository;

    public MarkProcessingCompleteCommandHandler(PhotoRepository photoRepository,
                                                PhotoEventRepository eventRepository) {
        this.photoRepository = photoRepository;
        this.eventRepository = eventRepository;
    }

    public void handle(MarkProcessingCompleteCommand command) {
        var photo = photoRepository.findById(command.photoId())
                .orElseThrow(() -> new IllegalArgumentException("Photo not found"));

        photo.markComplete();
        photoRepository.save(photo);

        eventRepository.save(PhotoEvent.of(photo.getPhotoId(), EventType.PROCESSING_COMPLETED,
                "Processing complete"));
    }
}

