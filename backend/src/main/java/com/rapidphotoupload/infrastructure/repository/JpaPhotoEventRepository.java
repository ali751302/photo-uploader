package com.rapidphotoupload.infrastructure.repository;

import com.rapidphotoupload.infrastructure.entity.PhotoEventEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface JpaPhotoEventRepository extends JpaRepository<PhotoEventEntity, UUID> {
    List<PhotoEventEntity> findByPhotoIdOrderByOccurredAtAsc(UUID photoId);
}

