import apiClient from "./api";

export type PhotoEventDto = {
  eventId: string;
  photoId: string;
  eventType: string;
  occurredAt: string;
  message: string;
};

export const listEvents = (photoId?: string, page: number = 0, size: number = 10) => {
  return apiClient
    .get<PhotoEventDto[]>("/events", {
      params: { photoId, page, size }
    })
    .then((res) => res.data);
};

