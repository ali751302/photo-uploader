import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/upload", label: "Upload", icon: "📤" },
  { to: "/gallery", label: "Gallery", icon: "🖼️" },
  { to: "/queue", label: "Queue", icon: "⏳" },
  { to: "/timeline", label: "Timeline", icon: "📊" }
];

function Navigation() {
  return (
    <nav className="glass-effect border-b border-gray-800/50 sticky top-0 z-50 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="gradient-bg rounded-lg p-2">
            <span className="text-xl">⚡</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            RapidPhotoUpload
          </span>
        </div>
        <div className="flex gap-2 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-4 py-2 transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50"
                    : "text-gray-300 hover:bg-gray-800/50 hover:text-white"
                }`
              }
            >
              <span>{item.icon}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;

