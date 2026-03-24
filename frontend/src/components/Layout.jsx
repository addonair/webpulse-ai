import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-gray-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-500 rounded-md flex items-center justify-center font-bold text-sm">
                W
              </div>
              <span className="text-lg font-semibold">WebPulse AI</span>
            </Link>
            <div className="flex items-center gap-4 text-sm text-gray-300">
              <Link to="/" className="hover:text-white transition">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-gray-500 text-center text-xs py-4">
        WebPulse AI &mdash; Autonomous Website Testing &amp; Monitoring
      </footer>
    </div>
  );
}
