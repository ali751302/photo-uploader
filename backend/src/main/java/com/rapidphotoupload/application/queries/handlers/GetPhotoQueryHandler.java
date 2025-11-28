package com.rapidphotoupload.application.queries.handlers;

import com.rapidphotoupload.application.queries.GetPhotoQuery;
import com.rapidphotoupload.domain.photo.Photo;
import com.rapidphotoupload.domain.photo.PhotoRepository;
import org.springframework.stereotype.Service;

@Service
public class GetPhotoQueryHandler {
    private final PhotoRepository photoRepository;

    public GetPhotoQueryHandler(PhotoRepository photoRepository) {
        this.photoRepository = photoRepository;
    }

    public Photo handle(GetPhotoQuery query) {
        return photoRepository.findById(query.photoId())
                .orElseThrow(() -> new IllegalArgumentException("Photo not found"));
    }
}

