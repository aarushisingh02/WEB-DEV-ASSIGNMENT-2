import { Outlet, Link, useNavigate, useLocation } from "react-router";
import { Calendar, User, LogOut, Menu, X, LogIn } from "lucide-react";
import { Button } from "./ui/button";
import { getCurrentUser, logout } from "../utils/storage";
import { useState, useEffect } from "react";

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Update user state when location changes
    setCurrentUser(getCurrentUser());
  }, [location]);

  const handleLogout = () => {
    logout();
    setCurrentUser(null);
    navigate("/");
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2" onClick={handleNavClick}>
              <Calendar className="size-8 text-indigo-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-500 bg-clip-text text-transparent">Eventify</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className={`text-slate-700 hover:text-indigo-600 transition-colors ${
                  location.pathname === "/" ? "text-indigo-600 font-medium" : ""
                }`}
              >
                Home
              </Link>
              <Link
                to="/events"
                className={`text-slate-700 hover:text-indigo-600 transition-colors ${
                  location.pathname === "/events" ? "text-indigo-600 font-medium" : ""
                }`}
              >
                Events
              </Link>
              {currentUser?.isAdmin && (
                <Link
                  to="/admin"
                  className={`text-slate-700 hover:text-indigo-600 transition-colors ${
                    location.pathname === "/admin" ? "text-indigo-600 font-medium" : ""
                  }`}
                >
                  Admin
                </Link>
              )}
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {currentUser ? (
                <div className="flex items-center gap-3">
                  <span className="text-slate-700">Hi, {currentUser.name}</span>
                  <Button variant="outline" size="sm" onClick={handleLogout}>
                    <LogOut className="size-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Button size="sm" onClick={() => navigate("/login")}>
                  <LogIn className="size-4 mr-2" />
                  Login
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-slate-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="size-6" />
              ) : (
                <Menu className="size-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col gap-4">
                <Link
                  to="/"
                  className={`text-gray-700 hover:text-blue-600 transition-colors px-2 py-1 ${
                    location.pathname === "/" ? "text-blue-600 font-medium" : ""
                  }`}
                  onClick={handleNavClick}
                >
                  Home
                </Link>
                <Link
                  to="/events"
                  className={`text-gray-700 hover:text-blue-600 transition-colors px-2 py-1 ${
                    location.pathname === "/events" ? "text-blue-600 font-medium" : ""
                  }`}
                  onClick={handleNavClick}
                >
                  Events
                </Link>
                {currentUser?.isAdmin && (
                  <Link
                    to="/admin"
                    className={`text-gray-700 hover:text-blue-600 transition-colors px-2 py-1 ${
                      location.pathname === "/admin" ? "text-blue-600 font-medium" : ""
                    }`}
                    onClick={handleNavClick}
                  >
                    Admin
                  </Link>
                )}
                <div className="border-t pt-4 mt-2">
                  {currentUser ? (
                    <>
                      <div className="flex items-center gap-2 px-2 mb-3">
                        <User className="size-4 text-gray-600" />
                        <span className="text-sm text-gray-700">{currentUser.name}</span>
                      </div>
                      <Button onClick={handleLogout} variant="outline" className="w-full">
                        <LogOut className="size-4 mr-2" />
                        Logout
                      </Button>
                    </>
                  ) : (
                    <Button onClick={() => { navigate("/login"); handleNavClick(); }} className="w-full">
                      Login
                    </Button>
                  )}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="size-6" />
                <span className="text-xl font-bold">Eventify</span>
              </div>
              <p className="text-gray-400 text-sm">
                Your premier platform for discovering and managing amazing events.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="hover:text-white transition-colors">
                    Browse Events
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Categories</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Technology</li>
                <li>Business</li>
                <li>Arts & Culture</li>
                <li>Sports & Fitness</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>support@eventify.com</li>
                <li>+1 (555) 123-4567</li>
                <li>San Francisco, CA</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
            © 2026 Eventify. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}