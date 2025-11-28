package com.rapidphotoupload.infrastructure.repository;

import com.rapidphotoupload.domain.events.PhotoEvent;
import com.rapidphotoupload.domain.events.PhotoEventRepository;
import com.rapidphotoupload.infrastructure.entity.PhotoEventEntity;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Repository
@Transactional
public class PhotoEventRepositoryAdapter implements PhotoEventRepository {
    private final JpaPhotoEventRepository jpaPhotoEventRepository;

    public PhotoEventRepositoryAdapter(JpaPhotoEventRepository jpaPhotoEventRepository) {
        this.jpaPhotoEventRepository = jpaPhotoEventRepository;
    }

    @Override
    public PhotoEvent save(PhotoEvent event) {
        var entity = toEntity(event);
        var saved = jpaPhotoEventRepository.save(entity);
        return toDomain(saved);
    }

    @Override
    public List<PhotoEvent> findByPhotoId(UUID photoId) {
        return jpaPhotoEventRepository.findByPhotoIdOrderByOccurredAtAsc(photoId)
                .stream()
                .map(this::toDomain)
                .toList();
    }

    @Override
    public List<PhotoEvent> findAll() {
        return jpaPhotoEventRepository.findAll()
                .stream()
                .map(this::toDomain)
                .toList();
    }

    @Override
    public List<PhotoEvent> findAll(int page, int size) {
        var pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "occurredAt"));
        return jpaPhotoEventRepository.findAll(pageable)
                .stream()
                .map(this::toDomain)
                .toList();
    }

    private PhotoEventEntity toEntity(PhotoEvent event) {
        var entity = new PhotoEventEntity();
        entity.setEventId(event.getEventId());
        entity.setPhotoId(event.getPhotoId());
        entity.setEventType(event.getEventType());
        entity.setOccurredAt(event.getOccurredAt());
        entity.setMessage(event.getMessage());
        return entity;
    }

    private PhotoEvent toDomain(PhotoEventEntity entity) {
        return PhotoEvent.restore(
                entity.getEventId(),
                entity.getPhotoId(),
                entity.getEventType(),
                entity.getOccurredAt(),
                entity.getMessage()
        );
    }
}

