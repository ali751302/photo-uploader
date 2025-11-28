import { useEffect, useState } from "react";
import { PhotoDto, listPhotos } from "../api/photoApi";
import UploadCard from "../components/UploadCard";

function QueuePage() {
  const [queue, setQueue] = useState<PhotoDto[]>([]);

  useEffect(() => {
    let mounted = true;

    const fetchQueue = async () => {
      try {
        const photos = await listPhotos();
        if (mounted) {
          setQueue(
            photos.filter((photo) =>
              ["PENDING", "UPLOADING", "PROCESSING"].includes(photo.status)
            )
          );
        }
      } catch (error) {
        console.error("Unable to load queue", error);
      }
    };

    fetchQueue();
    const interval = setInterval(fetchQueue, 4000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <header className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Processing Queue
            </h1>
            <p className="text-gray-400 mt-1">
              Pending and processing photos refresh automatically every 4 seconds
            </p>
          </div>
          {queue.length > 0 && (
            <div className="glass-effect rounded-full px-4 py-2 border border-purple-500/30">
              <span className="text-sm font-medium text-purple-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                {queue.length} {queue.length === 1 ? "item" : "items"}
              </span>
            </div>
          )}
        </div>
      </header>

      <div className="space-y-4">
        {queue.map((photo) => (
          <UploadCard
            key={photo.photoId}
            fileName={photo.fileName}
            progress={photo.uploadProgress}
            status={photo.status.toLowerCase()}
          />
        ))}
        {!queue.length && (
          <div className="glass-effect rounded-2xl p-12 text-center">
            <div className="inline-flex flex-col items-center gap-4">
              <div className="text-6xl">✅</div>
              <div>
                <p className="text-xl font-semibold text-white mb-2">Queue is empty</p>
                <p className="text-gray-400">All photos have been processed!</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default QueuePage;
