package com.rapidphotoupload.infrastructure.processing;

import com.rapidphotoupload.application.commands.MarkProcessingCompleteCommand;
import com.rapidphotoupload.application.commands.StartProcessingCommand;
import com.rapidphotoupload.application.commands.handlers.MarkProcessingCompleteCommandHandler;
import com.rapidphotoupload.application.commands.handlers.StartProcessingCommandHandler;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class PhotoProcessingService {

    private final StartProcessingCommandHandler startProcessingCommandHandler;
    private final MarkProcessingCompleteCommandHandler markProcessingCompleteCommandHandler;

    public PhotoProcessingService(StartProcessingCommandHandler startProcessingCommandHandler,
                                  MarkProcessingCompleteCommandHandler markProcessingCompleteCommandHandler) {
        this.startProcessingCommandHandler = startProcessingCommandHandler;
        this.markProcessingCompleteCommandHandler = markProcessingCompleteCommandHandler;
    }

    public void process(UUID photoId) {
        try {
            startProcessingCommandHandler.handle(new StartProcessingCommand(photoId));
            Thread.sleep(1_000);
            Thread.sleep(1_000);
            markProcessingCompleteCommandHandler.handle(new MarkProcessingCompleteCommand(photoId));
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("Processing interrupted", e);
        }
    }
}

