import { useEffect, useState, useRef, useCallback } from "react";
import PhotoCard from "../components/PhotoCard";
import ConfirmDialog from "../components/ConfirmDialog";
import { PhotoDto, listPhotos, deletePhotos } from "../api/photoApi";

const PAGE_SIZE = 10;

function GalleryPage() {
  const [photos, setPhotos] = useState<PhotoDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const observerTarget = useRef<HTMLDivElement>(null);

  const fetchPhotos = useCallback(async (page: number = 0, append: boolean = false) => {
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      
      const data = await listPhotos(page, PAGE_SIZE);
      
      if (append) {
        setPhotos((prev) => [...prev, ...data]);
      } else {
        setPhotos(data);
      }
      
      setHasMore(data.length === PAGE_SIZE);
      setCurrentPage(page);
    } catch (error) {
      console.error("Unable to load photos", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  // Refresh first page to update statuses and add new photos
  const refreshStatuses = useCallback(async () => {
    try {
      const data = await listPhotos(0, PAGE_SIZE);
      setPhotos((prev) => {
        const existingIds = new Set(prev.map((p) => p.photoId));
        const newPhotos = data.filter((p) => !existingIds.has(p.photoId));
        
        // Update existing photos with new data
        const updated = prev.map((photo) => {
          const updatedPhoto = data.find((d) => d.photoId === photo.photoId);
          return updatedPhoto || photo;
        });
        
        // Add new photos at the top only if we're on the first page (currentPage === 0)
        // This prevents adding duplicates when user has scrolled to later pages
        if (currentPage === 0 && newPhotos.length > 0) {
          return [...newPhotos, ...updated];
        }
        
        return updated;
      });
    } catch (error) {
      console.error("Unable to refresh photo statuses", error);
    }
  }, [currentPage]);

  useEffect(() => {
    fetchPhotos(0, false);
  }, [fetchPhotos]);

  // Auto-refresh statuses every 3 seconds
  useEffect(() => {
    // Only start polling after initial load
    if (loading) return;

    const interval = setInterval(() => {
      refreshStatuses();
    }, 3000);

    return () => clearInterval(interval);
  }, [loading, refreshStatuses]);

  const handleSelectPhoto = (photoId: string, selected: boolean) => {
    setSelectedPhotoIds((prev) => {
      const next = new Set(prev);
      if (selected) {
        next.add(photoId);
      } else {
        next.delete(photoId);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    if (selectedPhotoIds.size === photos.length) {
      setSelectedPhotoIds(new Set());
    } else {
      setSelectedPhotoIds(new Set(photos.map((p) => p.photoId)));
    }
  };

  const handleDeleteClick = () => {
    if (selectedPhotoIds.size === 0) return;
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    setShowDeleteConfirm(false);
    setDeleting(true);
    try {
      await deletePhotos(Array.from(selectedPhotoIds));
      setSelectedPhotoIds(new Set());
      setSelectionMode(false);
      // Refresh photos
      await fetchPhotos(0, false);
    } catch (error) {
      console.error("Failed to delete photos", error);
      alert("Failed to delete photos. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  const handleCancelSelection = () => {
    setSelectionMode(false);
    setSelectedPhotoIds(new Set());
  };

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore && !loading) {
          fetchPhotos(currentPage + 1, true);
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, loadingMore, loading, currentPage, fetchPhotos]);

  return (
    <section className="mx-auto max-w-7xl space-y-8">
      <header className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Gallery
            </h1>
            <p className="text-gray-400 mt-1">
              {selectionMode 
                ? `${selectedPhotoIds.size} photo${selectedPhotoIds.size !== 1 ? 's' : ''} selected`
                : "Scroll to load more photos"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {photos.length > 0 && !selectionMode && (
              <div className="glass-effect rounded-full px-4 py-2 border border-purple-500/30">
                <span className="text-sm font-medium text-purple-400">
                  {photos.length} {photos.length === 1 ? "photo" : "photos"}
                </span>
              </div>
            )}
            {photos.length > 0 && (
              <div className="flex items-center gap-2">
                {selectionMode ? (
                  <>
                    {selectedPhotoIds.size > 0 && (
                      <button
                        onClick={handleSelectAll}
                        className="glass-effect rounded-lg px-4 py-2 border border-purple-500/30 text-sm font-medium text-purple-400 hover:bg-purple-500/10 transition-colors"
                      >
                        {selectedPhotoIds.size === photos.length ? "Deselect All" : "Select All"}
                      </button>
                    )}
                    <button
                      onClick={handleDeleteClick}
                      disabled={selectedPhotoIds.size === 0 || deleting}
                      className="glass-effect rounded-lg px-4 py-2 border border-red-500/30 text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {deleting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                          Deleting...
                        </>
                      ) : (
                        <>
                          <span>🗑️</span>
                          Delete ({selectedPhotoIds.size})
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleCancelSelection}
                      className="glass-effect rounded-lg px-4 py-2 border border-gray-500/30 text-sm font-medium text-gray-400 hover:bg-gray-500/10 transition-colors"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setSelectionMode(true)}
                    className="glass-effect rounded-lg px-4 py-2 border border-purple-500/30 text-sm font-medium text-purple-400 hover:bg-purple-500/10 transition-colors"
                  >
                    Select
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {loading ? (
        <div className="glass-effect rounded-2xl p-12 text-center">
          <div className="inline-flex items-center gap-3 text-gray-400">
            <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            <span>Loading photos...</span>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {photos.map((photo) => (
              <PhotoCard
                key={photo.photoId}
                photo={photo}
                isSelected={selectedPhotoIds.has(photo.photoId)}
                onSelect={handleSelectPhoto}
                selectionMode={selectionMode}
              />
            ))}
            {!photos.length && (
              <div className="col-span-full glass-effect rounded-2xl p-12 text-center">
                <div className="inline-flex flex-col items-center gap-4">
                  <div className="text-6xl">🖼️</div>
                  <div>
                    <p className="text-xl font-semibold text-white mb-2">No photos yet</p>
                    <p className="text-gray-400">Upload something to get started!</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Infinite scroll trigger */}
          {hasMore && (
            <div ref={observerTarget} className="flex justify-center py-8">
              {loadingMore && (
                <div className="glass-effect rounded-full px-6 py-3 border border-purple-500/30">
                  <div className="inline-flex items-center gap-3 text-purple-400">
                    <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm font-medium">Loading more photos...</span>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {!hasMore && photos.length > 0 && (
            <div className="text-center py-8">
              <div className="glass-effect rounded-full px-6 py-3 border border-gray-700/30 inline-block">
                <span className="text-sm text-gray-400">All photos loaded</span>
              </div>
            </div>
          )}
        </>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title="Delete Photos"
        message={`Are you sure you want to delete ${selectedPhotoIds.size} photo${selectedPhotoIds.size > 1 ? 's' : ''}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        variant="danger"
      />
    </section>
  );
}

export default GalleryPage;

