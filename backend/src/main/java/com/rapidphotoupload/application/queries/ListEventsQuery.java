package com.rapidphotoupload.application.queries;

import java.util.UUID;

public record ListEventsQuery(UUID photoId, int page, int size) {
    public ListEventsQuery(UUID photoId) {
        this(photoId, 0, 10);
    }
}

