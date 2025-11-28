package com.rapidphotoupload.domain.photo.value;

import java.util.Objects;

public final class ObjectKey {
    private final String value;

    private ObjectKey(String value) {
        this.value = value;
    }

    public static ObjectKey of(String value) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Object key must not be blank");
        }
        return new ObjectKey(value);
    }

    public String getValue() {
        return value;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ObjectKey objectKey)) return false;
        return value.equals(objectKey.value);
    }

    @Override
    public int hashCode() {
        return Objects.hash(value);
    }

    @Override
    public String toString() {
        return value;
    }
}

