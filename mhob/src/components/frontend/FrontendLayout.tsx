import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/training', label: 'Training' },
  { path: '/ecosystem', label: 'Ecosystem' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contact' },
];

export default function FrontendLayout() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#F5F1E8]/95 backdrop-blur-xl shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between">
          <Link to="/" className="font-display text-2xl font-medium text-[#0F2F2A]">
            Mazeedahandco
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-body transition-colors relative ${
                  location.pathname === link.path
                    ? 'text-[#C8A96A]'
                    : 'text-[#1A1A1A] hover:text-[#A6788C]'
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#C8A96A]" />
                )}
              </Link>
            ))}
          </div>

          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center px-5 py-2.5 bg-[#0F2F2A] text-white text-sm font-medium rounded-[10px] hover:bg-[#1A4A40] transition-colors"
          >
            Get in Touch
          </Link>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#F5F1E8] border-t border-black/5 absolute top-[72px] left-0 right-0 shadow-lg">
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-body ${
                    location.pathname === link.path ? 'text-[#C8A96A] font-medium' : 'text-[#1A1A1A]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center justify-center px-5 py-3 bg-[#0F2F2A] text-white text-sm font-medium rounded-[10px]"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#0F2F2A] text-white">
        <div className="max-w-[1280px] mx-auto px-6 pt-16 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="font-display text-xl font-medium mb-4">Mazeedahandco</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Strategic Digital Solutions for Brands That Lead
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-medium mb-4 text-[#C8A96A]">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'About', 'Services', 'Portfolio', 'Blog', 'Contact'].map((item) => (
                  <li key={item}>
                    <Link
                      to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                      className="text-white/60 text-sm hover:text-[#C8A96A] transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-sm font-medium mb-4 text-[#C8A96A]">Services</h4>
              <ul className="space-y-3">
                {['Brand Strategy', 'Social Media Management', 'Content Creation', 'VA Training'].map((item) => (
                  <li key={item}>
                    <span className="text-white/60 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-sm font-medium mb-4 text-[#C8A96A]">Connect</h4>
              <p className="text-white/60 text-sm mb-4">hello@mazeedahandco.com</p>
              <div className="flex gap-4">
                {['Instagram', 'LinkedIn', 'Twitter'].map((social) => (
                  <span
                    key={social}
                    className="text-white/60 text-sm hover:text-[#C8A96A] transition-colors cursor-pointer"
                  >
                    {social}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-6 text-center">
            <p className="text-white/40 text-xs">
              &copy; 2026 Mazeedahandco. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
