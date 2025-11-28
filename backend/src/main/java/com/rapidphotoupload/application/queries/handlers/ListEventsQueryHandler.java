package com.rapidphotoupload.application.queries.handlers;

import com.rapidphotoupload.application.queries.ListEventsQuery;
import com.rapidphotoupload.domain.events.PhotoEventRepository;
import org.springframework.stereotype.Service;

@Service
public class ListEventsQueryHandler {
    private final PhotoEventRepository eventRepository;

    public ListEventsQueryHandler(PhotoEventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    public java.util.List<com.rapidphotoupload.domain.events.PhotoEvent> handle(ListEventsQuery query) {
        if (query.photoId() != null) {
            return eventRepository.findByPhotoId(query.photoId());
        }
        return eventRepository.findAll(query.page(), query.size());
    }
}

