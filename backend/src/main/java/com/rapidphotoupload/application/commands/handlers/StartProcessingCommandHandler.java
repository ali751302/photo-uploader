package com.rapidphotoupload.application.commands.handlers;

import com.rapidphotoupload.application.commands.StartProcessingCommand;
import com.rapidphotoupload.domain.events.EventType;
import com.rapidphotoupload.domain.events.PhotoEvent;
import com.rapidphotoupload.domain.events.PhotoEventRepository;
import com.rapidphotoupload.domain.photo.PhotoRepository;
import org.springframework.stereotype.Service;

@Service
public class StartProcessingCommandHandler {
    private final PhotoRepository photoRepository;
    private final PhotoEventRepository eventRepository;

    public StartProcessingCommandHandler(PhotoRepository photoRepository,
                                         PhotoEventRepository eventRepository) {
        this.photoRepository = photoRepository;
        this.eventRepository = eventRepository;
    }

    public void handle(StartProcessingCommand command) {
        var photo = photoRepository.findById(command.photoId())
                .orElseThrow(() -> new IllegalArgumentException("Photo not found"));

        photo.markProcessing();
        photoRepository.save(photo);

        eventRepository.save(PhotoEvent.of(photo.getPhotoId(), EventType.PROCESSING_STARTED,
                "Processing started"));
    }
}

