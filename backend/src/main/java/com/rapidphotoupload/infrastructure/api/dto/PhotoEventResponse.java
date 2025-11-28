package com.rapidphotoupload.infrastructure.api.dto;

import com.rapidphotoupload.domain.events.PhotoEvent;

import java.time.Instant;
import java.util.UUID;

public record PhotoEventResponse(
        UUID eventId,
        UUID photoId,
        String eventType,
        Instant occurredAt,
        String message
) {
    public static PhotoEventResponse from(PhotoEvent event) {
        return new PhotoEventResponse(
                event.getEventId(),
                event.getPhotoId(),
                event.getEventType().name(),
                event.getOccurredAt(),
                event.getMessage()
        );
    }
}

