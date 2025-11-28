import apiClient from "./api";

export type PhotoDto = {
  photoId: string;
  fileName: string;
  size: number;
  objectKey: string;
  status: "PENDING" | "UPLOADING" | "PROCESSING" | "COMPLETE" | "FAILED";
  uploadProgress: number;
  viewUrl: string;
  createdAt: string;
  updatedAt: string;
};

export type InitUploadResponse = {
  photoId: string;
  presignedUrl: string;
};

export const initUpload = (file: File) => {
  return apiClient
    .post<InitUploadResponse>("/photos/init-upload", {
      fileName: file.name,
      size: file.size
    })
    .then((res) => res.data);
};

export const completeUpload = (photoId: string) => {
  return apiClient.post(`/photos/${photoId}/complete-upload`);
};

export const reportProgress = (photoId: string, progress: number) => {
  return apiClient.post(`/photos/${photoId}/progress`, null, {
    params: { progress }
  });
};

export const listPhotos = (page: number = 0, size: number = 10) => {
  return apiClient.get<PhotoDto[]>("/photos", {
    params: { page, size }
  }).then((res) => res.data);
};

export const getPhoto = (photoId: string) => {
  return apiClient.get<PhotoDto>(`/photos/${photoId}`).then((res) => res.data);
};

export const deletePhoto = (photoId: string) => {
  return apiClient.delete(`/photos/${photoId}`);
};

export const deletePhotos = (photoIds: string[]) => {
  return apiClient.delete("/photos", { data: photoIds });
};

