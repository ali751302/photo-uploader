package com.rapidphotoupload.application.services;

public interface PresignedUrlService {
    String createUploadUrl(String objectKey);
    String createViewUrl(String objectKey);
    void deleteObject(String objectKey);
}

