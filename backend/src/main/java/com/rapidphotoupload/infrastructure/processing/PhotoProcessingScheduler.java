package com.rapidphotoupload.infrastructure.processing;

import com.rapidphotoupload.domain.photo.PhotoRepository;
import com.rapidphotoupload.domain.photo.PhotoStatus;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class PhotoProcessingScheduler {

    private static final Logger log = LoggerFactory.getLogger(PhotoProcessingScheduler.class);

    private final PhotoRepository photoRepository;
    private final PhotoProcessingService processingService;

    public PhotoProcessingScheduler(PhotoRepository photoRepository,
                                    PhotoProcessingService processingService) {
        this.photoRepository = photoRepository;
        this.processingService = processingService;
    }

    @Scheduled(fixedDelay = 2000)
    public void poll() {
        photoRepository.findByStatus(PhotoStatus.UPLOADING)
                .forEach(photo -> {
                    log.info("Dispatching photo {} for processing", photo.getPhotoId());
                    processingService.process(photo.getPhotoId());
                });
    }
}

