import ProgressBar from "./ProgressBar";

type UploadCardProps = {
  fileName: string;
  progress: number;
  status: string;
  error?: string;
};

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "complete":
      return "bg-green-500/20 text-green-400 border-green-500/30";
    case "error":
      return "bg-red-500/20 text-red-400 border-red-500/30";
    case "uploading":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    case "processing":
      return "bg-purple-500/20 text-purple-400 border-purple-500/30";
    default:
      return "bg-gray-500/20 text-gray-400 border-gray-500/30";
  }
};

const getStatusIcon = (status: string) => {
  switch (status.toLowerCase()) {
    case "complete":
      return "✓";
    case "error":
      return "✕";
    case "uploading":
      return "↑";
    case "processing":
      return "⟳";
    default:
      return "○";
  }
};

function UploadCard({ fileName, progress, status, error }: UploadCardProps) {
  return (
    <div className="glass-effect card-hover rounded-xl p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30">
            <span className="text-lg">📄</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-white truncate">{fileName}</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {status === "complete" ? "Ready" : status === "uploading" ? "Uploading..." : status === "processing" ? "Processing..." : "Pending"}
            </p>
          </div>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${getStatusColor(status)}`}>
          <span className="text-sm">{getStatusIcon(status)}</span>
          <span className="capitalize hidden sm:inline">{status}</span>
        </div>
      </div>
      <div className="mt-4">
        <ProgressBar value={progress} showLabel={true} />
      </div>
      {error && (
        <div className="mt-3 rounded-lg bg-red-500/10 border border-red-500/30 p-2">
          <p className="text-xs text-red-400 flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </p>
        </div>
      )}
    </div>
  );
}

export default UploadCard;

