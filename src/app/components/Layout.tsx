import { Link, Outlet, useLocation } from "react-router";
import { X, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import BookingModal from "./BookingModal";
import tasknovaLogo from "../../assets/tasknova-logo.png";

export default function Layout() {
  const location = useLocation();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-white">
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={tasknovaLogo}
                alt="TaskNova"
                className="h-9 w-auto drop-shadow-sm"
                height={36}
              />
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                to="/services"
                className={`text-sm transition-colors ${
                  isActive("/services")
                    ? "text-[#2563EB] font-medium"
                    : "text-gray-600 hover:text-[#0F172A]"
                }`}
              >
                Services
              </Link>
              <Link
                to="/ai-agents"
                className={`text-sm transition-colors ${
                  isActive("/ai-agents")
                    ? "text-[#2563EB] font-medium"
                    : "text-gray-600 hover:text-[#0F172A]"
                }`}
              >
                AI Agents
              </Link>
              <Link
                to="/industries"
                className={`text-sm transition-colors ${
                  isActive("/industries")
                    ? "text-[#2563EB] font-medium"
                    : "text-gray-600 hover:text-[#0F172A]"
                }`}
              >
                Industries
              </Link>
              <Link
                to="/templates"
                className={`text-sm transition-colors ${
                  isActive("/templates")
                    ? "text-[#2563EB] font-medium"
                    : "text-gray-600 hover:text-[#0F172A]"
                }`}
              >
                Templates
              </Link>
              <Link
                to="/about"
                className={`text-sm transition-colors ${
                  isActive("/about")
                    ? "text-[#2563EB] font-medium"
                    : "text-gray-600 hover:text-[#0F172A]"
                }`}
              >
                About
              </Link>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setIsBookingOpen(true);
                }}
                className="px-5 py-2.5 bg-[#2563EB] text-white text-sm font-medium rounded-lg hover:bg-[#1d4ed8] transition-all shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30"
              >
                Book Call
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="max-w-7xl mx-auto px-6 py-4 space-y-3">
              <Link
                to="/services"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg transition-colors ${
                  isActive("/services")
                    ? "bg-blue-50 text-[#2563EB] font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Services
              </Link>
              <Link
                to="/ai-agents"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg transition-colors ${
                  isActive("/ai-agents")
                    ? "bg-blue-50 text-[#2563EB] font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                AI Agents
              </Link>
              <Link
                to="/industries"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg transition-colors ${
                  isActive("/industries")
                    ? "bg-blue-50 text-[#2563EB] font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Industries
              </Link>
              <Link
                to="/templates"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg transition-colors ${
                  isActive("/templates")
                    ? "bg-blue-50 text-[#2563EB] font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                Templates
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg transition-colors ${
                  isActive("/about")
                    ? "bg-blue-50 text-[#2563EB] font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                About
              </Link>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  setIsBookingOpen(true);
                }}
                className="w-full px-5 py-3 bg-[#2563EB] text-white font-medium rounded-lg hover:bg-[#1d4ed8] transition-all shadow-lg shadow-blue-500/20"
              >
                Book Call
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Page Content */}
      <main className="pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#1B2A4A] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <img src={tasknovaLogo} alt="TaskNova" className="h-9 w-auto" height={36} />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI-powered growth systems that eliminate manual work and automate your revenue engine.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/services" className="text-gray-400 hover:text-white text-sm transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/ai-agents" className="text-gray-400 hover:text-white text-sm transition-colors">
                    AI Agents
                  </Link>
                </li>
                <li>
                  <Link to="/templates" className="text-gray-400 hover:text-white text-sm transition-colors">
                    Templates
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/about" className="text-gray-400 hover:text-white text-sm transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/industries" className="text-gray-400 hover:text-white text-sm transition-colors">
                    Industries
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                >
                  <span className="sr-only">Twitter</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-gray-400 text-sm text-center">
              © 2026 TaskNova. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}