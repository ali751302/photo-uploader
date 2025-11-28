package com.rapidphotoupload.infrastructure.minio;

import com.rapidphotoupload.application.services.PresignedUrlService;
import io.minio.GetPresignedObjectUrlArgs;
import io.minio.MinioClient;
import io.minio.RemoveObjectArgs;
import io.minio.http.Method;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
public class MinioPresignedUrlService implements PresignedUrlService {

    private final MinioClient minioClient;
    private final MinioProperties properties;

    public MinioPresignedUrlService(MinioClient minioClient, MinioProperties properties) {
        this.minioClient = minioClient;
        this.properties = properties;

        ensureBucket();
    }

    @Override
    public String createUploadUrl(String objectKey) {
        try {
            return minioClient.getPresignedObjectUrl(
                    GetPresignedObjectUrlArgs.builder()
                            .method(Method.PUT)
                            .bucket(properties.bucket())
                            .object(objectKey)
                            .expiry((int) Duration.ofMinutes(15).toSeconds())
                            .build()
            );
        } catch (Exception e) {
            throw new IllegalStateException("Unable to generate presigned URL", e);
        }
    }

    @Override
    public String createViewUrl(String objectKey) {
        try {
            return minioClient.getPresignedObjectUrl(
                    GetPresignedObjectUrlArgs.builder()
                            .method(Method.GET)
                            .bucket(properties.bucket())
                            .object(objectKey)
                            .expiry((int) Duration.ofHours(24).toSeconds())
                            .build()
            );
        } catch (Exception e) {
            throw new IllegalStateException("Unable to generate view URL", e);
        }
    }

    @Override
    public void deleteObject(String objectKey) {
        try {
            minioClient.removeObject(
                    RemoveObjectArgs.builder()
                            .bucket(properties.bucket())
                            .object(objectKey)
                            .build()
            );
        } catch (Exception e) {
            throw new IllegalStateException("Unable to delete object from MinIO", e);
        }
    }

    private void ensureBucket() {
        try {
            boolean exists = minioClient.bucketExists(
                    io.minio.BucketExistsArgs.builder()
                            .bucket(properties.bucket())
                            .build()
            );
            if (!exists) {
                minioClient.makeBucket(
                        io.minio.MakeBucketArgs.builder()
                                .bucket(properties.bucket())
                                .build()
                );
            }
        } catch (Exception e) {
            throw new IllegalStateException("Unable to ensure bucket existence", e);
        }
    }
}

