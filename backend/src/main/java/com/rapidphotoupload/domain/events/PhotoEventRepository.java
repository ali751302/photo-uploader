package com.rapidphotoupload.domain.events;

import java.util.List;
import java.util.UUID;

public interface PhotoEventRepository {
    PhotoEvent save(PhotoEvent event);

    List<PhotoEvent> findByPhotoId(UUID photoId);

    List<PhotoEvent> findAll();

    List<PhotoEvent> findAll(int page, int size);
}

