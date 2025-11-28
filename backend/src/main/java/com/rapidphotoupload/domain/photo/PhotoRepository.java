package com.rapidphotoupload.domain.photo;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface PhotoRepository {
    Photo save(Photo photo);

    Optional<Photo> findById(UUID photoId);

    List<Photo> findAll();

    List<Photo> findAll(int page, int size);

    List<Photo> findByStatus(PhotoStatus status);

    void deleteById(UUID photoId);
}

