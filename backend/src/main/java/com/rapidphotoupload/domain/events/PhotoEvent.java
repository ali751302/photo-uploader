package com.rapidphotoupload.domain.events;

import java.time.Instant;
import java.util.UUID;

public class PhotoEvent {
    private final UUID eventId;
    private final UUID photoId;
    private final EventType eventType;
    private final Instant occurredAt;
    private final String message;

    private PhotoEvent(UUID eventId, UUID photoId, EventType eventType, Instant occurredAt, String message) {
        this.eventId = eventId;
        this.photoId = photoId;
        this.eventType = eventType;
        this.occurredAt = occurredAt;
        this.message = message;
    }

    public static PhotoEvent of(UUID photoId, EventType type, String message) {
        return new PhotoEvent(UUID.randomUUID(), photoId, type, Instant.now(), message);
    }

    public static PhotoEvent restore(UUID eventId, UUID photoId, EventType type, Instant occurredAt, String message) {
        return new PhotoEvent(eventId, photoId, type, occurredAt, message);
    }

    public UUID getEventId() {
        return eventId;
    }

    public UUID getPhotoId() {
        return photoId;
    }

    public EventType getEventType() {
        return eventType;
    }

    public Instant getOccurredAt() {
        return occurredAt;
    }

    public String getMessage() {
        return message;
    }
}

