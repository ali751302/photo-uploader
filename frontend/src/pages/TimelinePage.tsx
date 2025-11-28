import { FormEvent, useEffect, useState, useRef, useCallback } from "react";
import { PhotoEventDto, listEvents } from "../api/eventApi";
import Timeline from "../components/Timeline";

const PAGE_SIZE = 10;

function TimelinePage() {
  const [events, setEvents] = useState<PhotoEventDto[]>([]);
  const [photoIdFilter, setPhotoIdFilter] = useState("");
  const [appliedFilter, setAppliedFilter] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const observerTarget = useRef<HTMLDivElement>(null);

  const fetchEvents = useCallback(async (filter?: string, page: number = 0, append: boolean = false) => {
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      
      const data = await listEvents(filter, page, PAGE_SIZE);
      
      if (append) {
        setEvents((prev) => [...prev, ...data]);
      } else {
        setEvents(data);
      }
      
      setHasMore(data.length === PAGE_SIZE);
      setCurrentPage(page);
    } catch (error) {
      console.error("Unable to load events", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    setCurrentPage(0);
    fetchEvents(appliedFilter, 0, false);
  }, [appliedFilter, fetchEvents]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore && !loading && !appliedFilter) {
          fetchEvents(appliedFilter, currentPage + 1, true);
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
  }, [hasMore, loadingMore, loading, currentPage, appliedFilter, fetchEvents]);

  const handleFilter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const sanitized = photoIdFilter.trim() || undefined;
    setAppliedFilter(sanitized);
  };

  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          Event Timeline
        </h1>
        <p className="text-gray-400">
          Observe lifecycle events for each upload. Scroll to load more.
        </p>
      </header>

      <form
        className="glass-effect flex gap-3 rounded-xl p-4"
        onSubmit={handleFilter}
      >
        <input
          type="text"
          placeholder="Filter by photo ID (optional)"
          value={photoIdFilter}
          onChange={(event) => setPhotoIdFilter(event.target.value)}
          className="flex-1 rounded-lg border border-gray-700/50 bg-gray-950/50 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
        />
        <button
          type="submit"
          className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all hover:scale-105"
        >
          Apply Filter
        </button>
      </form>

      {loading ? (
        <div className="glass-effect rounded-2xl p-12 text-center">
          <div className="inline-flex items-center gap-3 text-gray-400">
            <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            <span>Loading events...</span>
          </div>
        </div>
      ) : (
        <>
          <Timeline events={events} />
          
          {/* Infinite scroll trigger - only show when not filtering */}
          {!appliedFilter && hasMore && (
            <div ref={observerTarget} className="flex justify-center py-8">
              {loadingMore && (
                <div className="glass-effect rounded-full px-6 py-3 border border-purple-500/30">
                  <div className="inline-flex items-center gap-3 text-purple-400">
                    <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm font-medium">Loading more events...</span>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {!appliedFilter && !hasMore && events.length > 0 && (
            <div className="text-center py-8">
              <div className="glass-effect rounded-full px-6 py-3 border border-gray-700/30 inline-block">
                <span className="text-sm text-gray-400">All events loaded</span>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default TimelinePage;