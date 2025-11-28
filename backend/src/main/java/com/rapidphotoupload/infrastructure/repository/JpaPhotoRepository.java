package com.rapidphotoupload.infrastructure.repository;

import com.rapidphotoupload.domain.photo.PhotoStatus;
import com.rapidphotoupload.infrastructure.entity.PhotoEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface JpaPhotoRepository extends JpaRepository<PhotoEntity, UUID> {
    List<PhotoEntity> findByStatus(PhotoStatus status);
}

