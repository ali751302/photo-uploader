import { PhotoEventDto } from "../api/eventApi";

type TimelineProps = {
  events: PhotoEventDto[];
};

const getEventIcon = (eventType: string) => {
  const icons: Record<string, string> = {
    CREATED: "✨",
    UPLOAD_STARTED: "↑",
    UPLOAD_PROGRESS: "↑",
    UPLOADED: "✓",
    PROCESSING_STARTED: "⟳",
    PROCESSING_COMPLETED: "✅",
    DELETED: "🗑️",
    ERROR: "✕",
    FAILED: "✕",
  };
  return icons[eventType] || "•";
};

const getEventColor = (eventType: string) => {
  const colors: Record<string, { gradient: string; border: string; text: string; dot: string }> = {
    CREATED: { 
      gradient: "from-blue-500/20 to-cyan-500/20", 
      border: "border-blue-500/30", 
      text: "text-blue-400",
      dot: "bg-blue-500/50"
    },
    UPLOAD_PROGRESS: { 
      gradient: "from-purple-500/20 to-pink-500/20", 
      border: "border-purple-500/30", 
      text: "text-purple-400",
      dot: "bg-purple-500/50"
    },
    UPLOADED: { 
      gradient: "from-green-500/20 to-emerald-500/20", 
      border: "border-green-500/30", 
      text: "text-green-400",
      dot: "bg-green-500/50"
    },
    PROCESSING_STARTED: { 
      gradient: "from-yellow-500/20 to-orange-500/20", 
      border: "border-yellow-500/30", 
      text: "text-yellow-400",
      dot: "bg-yellow-500/50"
    },
    PROCESSING_COMPLETED: { 
      gradient: "from-green-500/20 to-teal-500/20", 
      border: "border-green-500/30", 
      text: "text-green-400",
      dot: "bg-green-500/50"
    },
    DELETED: { 
      gradient: "from-red-500/20 to-rose-500/20", 
      border: "border-red-500/30", 
      text: "text-red-400",
      dot: "bg-red-500/50"
    },
    ERROR: { 
      gradient: "from-red-500/20 to-rose-500/20", 
      border: "border-red-500/30", 
      text: "text-red-400",
      dot: "bg-red-500/50"
    },
    FAILED: { 
      gradient: "from-red-500/20 to-rose-500/20", 
      border: "border-red-500/30", 
      text: "text-red-400",
      dot: "bg-red-500/50"
    },
  };
  return colors[eventType] || { 
    gradient: "from-gray-500/20 to-gray-500/20", 
    border: "border-gray-500/30", 
    text: "text-gray-400",
    dot: "bg-gray-500/50"
  };
};

function Timeline({ events }: TimelineProps) {
  if (!events.length) {
    return (
      <div className="glass-effect rounded-2xl p-12 text-center">
        <div className="inline-flex flex-col items-center gap-4">
          <div className="text-6xl">📊</div>
          <div>
            <p className="text-xl font-semibold text-white mb-2">No events yet</p>
            <p className="text-gray-400">Events will appear here as photos are processed</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative space-y-4">
      {/* Timeline line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/50 via-pink-500/50 to-purple-500/50" />
      
      {events.map((event, index) => {
        const colors = getEventColor(event.eventType);
        return (
          <div
            key={event.eventId}
            className="relative flex gap-4 card-hover glass-effect rounded-xl p-5 ml-8"
          >
            {/* Timeline dot */}
            <div className={`absolute -left-10 top-6 w-4 h-4 rounded-full border-2 border-gray-800 ${colors.dot}`} />
            
            <div className="flex-shrink-0">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colors.gradient} ${colors.border} flex items-center justify-center text-xl border`}>
                {getEventIcon(event.eventType)}
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex-1">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold bg-gradient-to-r ${colors.gradient} ${colors.border} ${colors.text}`}>
                    {event.eventType.replace(/_/g, " ")}
                  </div>
                  <p className="mt-2 text-sm text-gray-300">{event.message}</p>
                </div>
                <div className="flex-shrink-0 text-right">
                  <div className="text-xs text-gray-400">
                    {new Date(event.occurredAt).toLocaleDateString()}
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(event.occurredAt).toLocaleTimeString()}
                  </div>
                </div>
              </div>
              {event.photoId && (
                <div className="mt-2 text-xs text-gray-500 font-mono">
                  Photo: {event.photoId.substring(0, 8)}...
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Timeline;

