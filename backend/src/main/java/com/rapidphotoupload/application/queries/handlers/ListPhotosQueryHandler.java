package com.rapidphotoupload.application.queries.handlers;

import com.rapidphotoupload.application.queries.ListPhotosQuery;
import com.rapidphotoupload.domain.photo.PhotoRepository;
import org.springframework.stereotype.Service;

@Service
public class ListPhotosQueryHandler {
    private final PhotoRepository photoRepository;

    public ListPhotosQueryHandler(PhotoRepository photoRepository) {
        this.photoRepository = photoRepository;
    }

    public java.util.List<com.rapidphotoupload.domain.photo.Photo> handle(ListPhotosQuery query) {
        return photoRepository.findAll(query.page(), query.size());
    }
}

