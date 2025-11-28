import { PhotoDto } from "../api/photoApi";

type PhotoCardProps = {
  photo: PhotoDto;
  isSelected?: boolean;
  onSelect?: (photoId: string, selected: boolean) => void;
  selectionMode?: boolean;
};

const getStatusBadge = (status: string) => {
  const configs: Record<string, { color: string; icon: string }> = {
    COMPLETE: { color: "bg-green-500/20 text-green-400 border-green-500/30", icon: "✓" },
    PROCESSING: { color: "bg-purple-500/20 text-purple-400 border-purple-500/30", icon: "⟳" },
    UPLOADING: { color: "bg-blue-500/20 text-blue-400 border-blue-500/30", icon: "↑" },
    PENDING: { color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", icon: "○" },
    FAILED: { color: "bg-red-500/20 text-red-400 border-red-500/30", icon: "✕" },
  };
  return configs[status] || configs.PENDING;
};

function PhotoCard({ photo, isSelected = false, onSelect, selectionMode = false }: PhotoCardProps) {
  const statusConfig = getStatusBadge(photo.status);
  
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onSelect) {
      onSelect(photo.photoId, e.target.checked);
    }
  };
  
  return (
    <div className={`group card-hover glass-effect rounded-2xl overflow-hidden shadow-xl ${isSelected ? 'ring-2 ring-purple-500' : ''}`}>
      <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
        {photo.viewUrl ? (
          <img
            src={photo.viewUrl}
            alt={photo.fileName}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-2">🖼️</div>
              <p className="text-xs">No image</p>
            </div>
          </div>
        )}
        {selectionMode && (
          <div className="absolute top-3 left-3 z-10">
            <label className="cursor-pointer group/checkbox">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={handleCheckboxChange}
                className="sr-only"
              />
              <div
                className={`relative w-7 h-7 rounded-lg border-2 transition-all duration-300 flex items-center justify-center ${
                  isSelected
                    ? "bg-gradient-to-br from-purple-500 to-pink-500 border-purple-400 shadow-lg shadow-purple-500/50 scale-100"
                    : "glass-effect border-white/30 hover:border-purple-400/50 hover:bg-purple-500/10 group-hover/checkbox:scale-110"
                }`}
              >
                {isSelected && (
                  <svg
                    className="w-4 h-4 text-white checkmark-animate"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
                {!isSelected && (
                  <div className="w-2 h-2 rounded-full bg-white/0 group-hover/checkbox:bg-white/20 transition-colors duration-200" />
                )}
              </div>
            </label>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium backdrop-blur-sm ${statusConfig.color}`}>
            <span className="text-xs">{statusConfig.icon}</span>
            <span className="hidden sm:inline">{photo.status}</span>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-white truncate">{photo.fileName}</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {(photo.size / 1024).toFixed(1)} KB
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">
            {new Date(photo.createdAt).toLocaleDateString()}
          </span>
          {photo.uploadProgress < 100 && photo.status !== "COMPLETE" && (
            <div className="flex items-center gap-1 text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              <span>{photo.uploadProgress}%</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PhotoCard;

