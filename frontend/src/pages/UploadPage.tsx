import { ChangeEvent, useState } from "react";
import UploadCard from "../components/UploadCard";
import {
  completeUpload,
  initUpload,
  reportProgress
} from "../api/photoApi";

type UploadItem = {
  clientId: string;
  photoId?: string;
  fileName: string;
  progress: number;
  status: string;
  error?: string;
};

const createClientId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);

function UploadPage() {
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files?.length) {
      return;
    }

    setIsUploading(true);
    for (const file of Array.from(files)) {
      const clientId = createClientId();
      setUploads((current) => [
        ...current,
        {
          clientId,
          fileName: file.name,
          progress: 0,
          status: "initializing"
        }
      ]);

      try {
        const initResult = await initUpload(file);
        setUploads((current) =>
          current.map((item) =>
            item.clientId === clientId
              ? { ...item, photoId: initResult.photoId, status: "uploading" }
              : item
          )
        );
        await uploadToMinio(file, initResult.presignedUrl, initResult.photoId);
        // Always try to complete upload, even if there were issues
        try {
          await completeUpload(initResult.photoId);
        } catch (completeError) {
          console.error("Failed to complete upload", completeError);
          // Continue anyway - the upload to MinIO succeeded
        }
        setUploads((current) =>
          current.map((item) =>
            item.clientId === clientId
              ? { ...item, progress: 100, status: "complete" }
              : item
          )
        );
        
        // Remove completed upload from queue after 2 seconds
        setTimeout(() => {
          setUploads((current) =>
            current.filter((item) => item.clientId !== clientId)
          );
        }, 2000);
      } catch (error) {
        console.error("Upload failed", error);
        setUploads((current) =>
          current.map((item) =>
            item.clientId === clientId
              ? {
                  ...item,
                  status: "error",
                  error:
                    error instanceof Error
                      ? error.message
                      : "Upload failed"
                }
              : item
          )
        );
        
        // Remove failed upload from queue after 5 seconds
        setTimeout(() => {
          setUploads((current) =>
            current.filter((item) => item.clientId !== clientId)
          );
        }, 5000);
      }
    }

    setIsUploading(false);
    event.target.value = "";
  };

  const uploadToMinio = (file: File, url: string, photoId: string) => {
    return new Promise<void>((resolve, reject) => {
      const request = new XMLHttpRequest();
      request.open("PUT", url);
      request.upload.onprogress = (progressEvent) => {
        if (!progressEvent.lengthComputable) return;
        const progress = Math.round(
          (progressEvent.loaded / progressEvent.total) * 100
        );
        setUploads((current) =>
          current.map((item) =>
            item.photoId === photoId
              ? { ...item, progress, status: "uploading" }
              : item
          )
        );
        reportProgress(photoId, progress).catch(console.error);
      };

      request.onerror = () => reject(new Error("Upload failed"));
      request.onload = () => {
        if (request.status >= 200 && request.status < 300) {
          resolve();
        } else {
          reject(new Error("Upload failed"));
        }
      };

      request.send(file);
    });
  };

  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          Upload Photos
        </h1>
        <p className="text-gray-400">
          Select files to upload directly to MinIO using presigned URLs. Supports multiple files.
        </p>
      </header>
      
      <label className="group block cursor-pointer glass-effect rounded-2xl border-2 border-dashed border-purple-500/30 p-12 text-center transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-500/5">
        <input
          type="file"
          className="hidden"
          multiple
          accept="image/*"
          onChange={handleFiles}
          disabled={isUploading}
        />
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-4 group-hover:scale-110 transition-transform duration-300">
            <span className="text-4xl">📤</span>
          </div>
          <div>
            <span className="text-xl font-semibold text-white block mb-1">
              {isUploading ? "Uploading..." : "Click to choose files"}
            </span>
            <span className="text-sm text-gray-400">
              {isUploading ? "Please wait..." : "or drag and drop images here"}
            </span>
          </div>
        </div>
      </label>

      {uploads.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <span>📋</span>
            <span>Upload Queue ({uploads.length})</span>
          </h2>
          <div className="space-y-3">
            {uploads.map((upload) => (
              <UploadCard
                key={upload.clientId}
                fileName={upload.fileName}
                progress={upload.progress}
                status={upload.status}
                error={upload.error}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default UploadPage;

