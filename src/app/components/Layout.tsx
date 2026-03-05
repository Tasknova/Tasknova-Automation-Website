import { Link, Outlet, useLocation } from "react-router";
import { X, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import BookingModal from "./BookingModal";
import tasknovaLogo from "../../assets/tasknova-logo.png";
import tasknovaLogoWhite from "../../assets/tasknova-logo-white-bg.png";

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
                <img src={tasknovaLogoWhite} alt="TaskNova" className="h-9 w-auto" height={36} />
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
                  href="https://www.linkedin.com/company/tasknovaorg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/tasknova.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                >
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="mailto:contact.tasknova@gmail.com"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                >
                  <span className="sr-only">Email</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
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