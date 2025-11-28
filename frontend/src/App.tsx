import { Navigate, Route, Routes } from "react-router-dom";
import Navigation from "./components/Navigation";
import UploadPage from "./pages/UploadPage";
import GalleryPage from "./pages/GalleryPage";
import QueuePage from "./pages/QueuePage";
import TimelinePage from "./pages/TimelinePage";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-950 text-white">
      <Navigation />
      <main className="p-6 md:p-8">
        <Routes>
          <Route path="/" element={<Navigate to="/upload" replace />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/queue" element={<QueuePage />} />
          <Route path="/timeline" element={<TimelinePage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

