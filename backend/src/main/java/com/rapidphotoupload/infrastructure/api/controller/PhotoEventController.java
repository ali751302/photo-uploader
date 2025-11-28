package com.rapidphotoupload.infrastructure.api.controller;

import com.rapidphotoupload.application.queries.ListEventsQuery;
import com.rapidphotoupload.application.queries.handlers.ListEventsQueryHandler;
import com.rapidphotoupload.infrastructure.api.dto.PhotoEventResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/events")
public class PhotoEventController {

    private final ListEventsQueryHandler listEventsQueryHandler;

    public PhotoEventController(ListEventsQueryHandler listEventsQueryHandler) {
        this.listEventsQueryHandler = listEventsQueryHandler;
    }

    @GetMapping
    public List<PhotoEventResponse> listEvents(
            @RequestParam(value = "photoId", required = false) UUID photoId,
            @RequestParam(value = "page", defaultValue = "0") int page,
            @RequestParam(value = "size", defaultValue = "10") int size) {
        return listEventsQueryHandler.handle(new ListEventsQuery(photoId, page, size))
                .stream()
                .map(PhotoEventResponse::from)
                .toList();
    }
}

