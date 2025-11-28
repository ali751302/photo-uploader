package com.rapidphotoupload.application.queries;

public record ListPhotosQuery(int page, int size) {
    public ListPhotosQuery {
        if (page < 0) {
            throw new IllegalArgumentException("Page must be zero or positive");
        }
        if (size <= 0 || size > 100) {
            throw new IllegalArgumentException("Size must be between 1 and 100");
        }
    }
}

