package com.rapidphotoupload.domain.photo.value;

import java.util.Objects;

public final class FileMetadata {
    private final String fileName;
    private final long size;

    private FileMetadata(String fileName, long size) {
        this.fileName = fileName;
        this.size = size;
    }

    public static FileMetadata of(String fileName, long size) {
        if (fileName == null || fileName.isBlank()) {
            throw new IllegalArgumentException("File name must not be blank");
        }
        if (size < 0) {
            throw new IllegalArgumentException("File size must be positive");
        }
        return new FileMetadata(fileName, size);
    }

    public String getFileName() {
        return fileName;
    }

    public long getSize() {
        return size;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof FileMetadata that)) return false;
        return size == that.size && fileName.equals(that.fileName);
    }

    @Override
    public int hashCode() {
        return Objects.hash(fileName, size);
    }
}

