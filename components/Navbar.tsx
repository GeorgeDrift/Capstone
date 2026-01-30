
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronRight,
  Home,
  Info,
  Settings,
  Package,
  Building2,
  BarChart3,
  PhoneCall,
  Globe2,
  MessageCircle,
  Moon,
  Sun
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useTheme();
  const whatsappNumber = '265885313313';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home className="w-5 h-5" /> },
    { name: 'About', path: '/about', icon: <Info className="w-5 h-5" /> },
    { name: 'Services', path: '/services', icon: <Settings className="w-5 h-5" /> },
    { name: 'Products', path: '/products', icon: <Package className="w-5 h-5" /> },
    { name: 'Industries', path: '/industries', icon: <Building2 className="w-5 h-5" /> },
    { name: 'Capabilities', path: '/capabilities', icon: <BarChart3 className="w-5 h-5" /> },
    { name: 'Contact', path: '/contact', icon: <PhoneCall className="w-5 h-5" /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isDrawerOpen]);

  return (
    <>
      {/* Top Navbar */}
      <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-40 h-20 flex items-center shadow-sm transition-colors">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              {/* Drawer Trigger */}
              <button
                onClick={() => setIsDrawerOpen(true)}
                className="p-2 -ml-2 text-slate-600 dark:text-slate-400 hover:text-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="Open Navigation"
              >
                <Menu size={28} />
              </button>

              <Link to="/" className="flex items-center space-x-2">
                <div className="flex flex-col">
                  <span className="text-navy dark:text-white font-bold text-xl tracking-tight leading-none">CAPSTONE</span>
                  <span className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-widest leading-none mt-1">Corporation Limited</span>
                </div>
              </Link>
            </div>

            {/* Desktop Quick Links */}
            <div className="hidden lg:flex items-center space-x-6">
              {navLinks.slice(0, 4).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-semibold transition-colors ${isActive(link.path) ? 'text-amber-600' : 'text-slate-600 dark:text-slate-300 hover:text-navy dark:hover:text-amber-400'
                    }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-green-700 transition-all flex items-center shadow-md"
              >
                <MessageCircle className="mr-2 w-4 h-4" /> WhatsApp
              </a>
              <Link
                to="/contact"
                className="bg-navy text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-slate-800 transition-all flex items-center shadow-md"
              >
                Inquiry <ChevronRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Quote Button (Icon only) */}
            <div className="lg:hidden flex items-center space-x-2">
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-green-600 p-2.5 rounded-lg text-white block">
                <MessageCircle size={20} />
              </a>
              <Link to="/contact" className="bg-navy p-2.5 rounded-lg text-white block">
                <PhoneCall size={20} />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Side Drawer Overlay / Backdrop */}
      <div
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setIsDrawerOpen(false)}
      />

      {/* Side Drawer Content */}
      <div
        className={`fixed top-0 left-0 bottom-0 w-[280px] sm:w-[350px] bg-white dark:bg-slate-900 z-50 shadow-2xl transition-transform duration-300 ease-in-out transform ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-navy dark:bg-slate-800">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-8 h-8 bg-white/20 rounded-md flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <span className="font-bold tracking-tight uppercase">Navigation</span>
            </div>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Drawer Navigation Links */}
          <div className="flex-grow overflow-y-auto py-6 px-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsDrawerOpen(false)}
                className={`flex items-center space-x-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${isActive(link.path)
                  ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 shadow-sm border border-amber-100 dark:border-amber-800'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-navy dark:hover:text-amber-400'
                  }`}
              >
                <span className={`${isActive(link.path) ? 'text-amber-500 dark:text-amber-400' : 'text-slate-400 dark:text-slate-500'}`}>
                  {link.icon}
                </span>
                <span>{link.name}</span>
              </Link>
            ))}
          </div>

          {/* Drawer Footer */}
          <div className="p-6 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
            <div className="mb-6">
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">Support</p>
              <div className="space-y-3">
                <div className="text-sm text-slate-600 dark:text-slate-300 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  <span>+265 885 313 313</span>
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  <span>bhana.salmaan@gmail.com</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col space-y-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green-600 text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-green-700 transition-all shadow-lg"
              >
                Chat on WhatsApp <MessageCircle className="ml-2 w-5 h-5" />
              </a>
              <Link
                to="/contact"
                onClick={() => setIsDrawerOpen(false)}
                className="w-full bg-navy text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-slate-800 transition-all shadow-lg"
              >
                Start Project <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
