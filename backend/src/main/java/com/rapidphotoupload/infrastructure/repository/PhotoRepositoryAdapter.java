package com.rapidphotoupload.infrastructure.repository;

import com.rapidphotoupload.domain.photo.Photo;
import com.rapidphotoupload.domain.photo.PhotoRepository;
import com.rapidphotoupload.domain.photo.PhotoStatus;
import com.rapidphotoupload.domain.photo.value.FileMetadata;
import com.rapidphotoupload.domain.photo.value.ObjectKey;
import com.rapidphotoupload.infrastructure.entity.PhotoEntity;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
@Transactional
public class PhotoRepositoryAdapter implements PhotoRepository {
    private final JpaPhotoRepository jpaPhotoRepository;

    public PhotoRepositoryAdapter(JpaPhotoRepository jpaPhotoRepository) {
        this.jpaPhotoRepository = jpaPhotoRepository;
    }

    @Override
    public Photo save(Photo photo) {
        var entity = toEntity(photo);
        var saved = jpaPhotoRepository.save(entity);
        return toDomain(saved);
    }

    @Override
    public Optional<Photo> findById(UUID photoId) {
        return jpaPhotoRepository.findById(photoId).map(this::toDomain);
    }

    @Override
    public List<Photo> findAll() {
        return jpaPhotoRepository.findAll().stream().map(this::toDomain).toList();
    }

    @Override
    public List<Photo> findAll(int page, int size) {
        var pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        return jpaPhotoRepository.findAll(pageable).stream().map(this::toDomain).toList();
    }

    @Override
    public List<Photo> findByStatus(PhotoStatus status) {
        return jpaPhotoRepository.findByStatus(status).stream().map(this::toDomain).toList();
    }

    @Override
    public void deleteById(UUID photoId) {
        jpaPhotoRepository.deleteById(photoId);
    }

    private PhotoEntity toEntity(Photo photo) {
        var entity = new PhotoEntity();
        entity.setPhotoId(photo.getPhotoId());
        entity.setFileName(photo.getMetadata().getFileName());
        entity.setObjectKey(photo.getObjectKey().getValue());
        entity.setSize(photo.getMetadata().getSize());
        entity.setStatus(photo.getStatus());
        entity.setUploadProgress(photo.getUploadProgress());
        entity.setCreatedAt(photo.getCreatedAt());
        entity.setUpdatedAt(photo.getUpdatedAt());
        return entity;
    }

    private Photo toDomain(PhotoEntity entity) {
        FileMetadata metadata = FileMetadata.of(entity.getFileName(), entity.getSize());
        ObjectKey objectKey = ObjectKey.of(entity.getObjectKey());
        return Photo.restore(
                entity.getPhotoId(),
                metadata,
                objectKey,
                entity.getStatus(),
                entity.getUploadProgress(),
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }
}

