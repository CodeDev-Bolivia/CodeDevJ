import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { navItems } from '../data/navigation';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/20 border-b border-gray-200/50 dark:border-white/5'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#inicio');
          }}
          className="flex items-center gap-2 group"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center text-white font-bold text-sm font-mono">
            &lt;/&gt;
          </div>
          <span className="text-xl font-bold font-[family-name:var(--font-heading)] text-text-light dark:text-white group-hover:text-primary transition-colors">
            Code<span className="gradient-text">Dev</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="px-4 py-2 rounded-lg text-sm font-medium
                text-text-light-muted dark:text-text-dark-muted
                hover:text-primary dark:hover:text-primary-light
                hover:bg-primary/5 dark:hover:bg-primary/10
                transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <motion.button
            whileTap={{ scale: 0.9, rotate: 180 }}
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 rounded-xl flex items-center justify-center
              bg-gray-100 dark:bg-white/10
              text-text-light-muted dark:text-text-dark-muted
              hover:bg-primary/10 hover:text-primary
              dark:hover:bg-primary/20 dark:hover:text-primary-light
              transition-all duration-200"
          >
            {theme === 'dark' ? <FaSun className="text-lg" /> : <FaMoon className="text-lg" />}
          </motion.button>

          {/* CTA Button */}
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contacto');
            }}
            className="hidden md:inline-flex px-5 py-2.5 rounded-xl text-sm font-semibold text-white
              bg-gradient-to-r from-primary via-secondary to-accent
              hover:shadow-lg hover:shadow-primary/30
              transition-all duration-300 animate-gradient"
          >
            Contáctanos
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle mobile menu"
            className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center
              bg-gray-100 dark:bg-white/10
              text-text-light dark:text-white
              transition-colors"
          >
            {isMobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-white/95 dark:bg-surface-dark/95 backdrop-blur-xl border-t border-gray-200/50 dark:border-white/5"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="block px-4 py-3 rounded-xl text-base font-medium
                    text-text-light-muted dark:text-text-dark-muted
                    hover:text-primary dark:hover:text-primary-light
                    hover:bg-primary/5 dark:hover:bg-primary/10
                    transition-all"
                >
                  {item.label}
                </motion.a>
              ))}
              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contacto');
                }}
                className="block mt-3 px-4 py-3 rounded-xl text-center text-base font-semibold text-white
                  bg-gradient-to-r from-primary via-secondary to-accent"
              >
                Contáctanos
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
