package com.rapidphotoupload.application.commands.handlers;

import com.rapidphotoupload.application.commands.CreatePhotoCommand;
import com.rapidphotoupload.application.commands.CreatePhotoResult;
import com.rapidphotoupload.application.services.ObjectKeyFactory;
import com.rapidphotoupload.application.services.PresignedUrlService;
import com.rapidphotoupload.domain.events.EventType;
import com.rapidphotoupload.domain.events.PhotoEvent;
import com.rapidphotoupload.domain.events.PhotoEventRepository;
import com.rapidphotoupload.domain.photo.Photo;
import com.rapidphotoupload.domain.photo.PhotoRepository;
import com.rapidphotoupload.domain.photo.value.FileMetadata;
import com.rapidphotoupload.domain.photo.value.ObjectKey;

import org.springframework.stereotype.Service;

@Service
public class CreatePhotoCommandHandler {
    private final PhotoRepository photoRepository;
    private final PhotoEventRepository eventRepository;
    private final ObjectKeyFactory objectKeyFactory;
    private final PresignedUrlService presignedUrlService;

    public CreatePhotoCommandHandler(PhotoRepository photoRepository,
                                     PhotoEventRepository eventRepository,
                                     ObjectKeyFactory objectKeyFactory,
                                     PresignedUrlService presignedUrlService) {
        this.photoRepository = photoRepository;
        this.eventRepository = eventRepository;
        this.objectKeyFactory = objectKeyFactory;
        this.presignedUrlService = presignedUrlService;
    }

    public CreatePhotoResult handle(CreatePhotoCommand command) {
        var metadata = FileMetadata.of(command.fileName(), command.size());
        var objectKeyValue = objectKeyFactory.buildKey(metadata.getFileName());
        var photo = Photo.createNew(metadata, ObjectKey.of(objectKeyValue));
        var saved = photoRepository.save(photo);

        eventRepository.save(PhotoEvent.of(saved.getPhotoId(), EventType.CREATED,
                "Upload initialized for %s".formatted(metadata.getFileName())));

        var presignedUrl = presignedUrlService.createUploadUrl(objectKeyValue);
        return new CreatePhotoResult(saved.getPhotoId(), presignedUrl);
    }
}

