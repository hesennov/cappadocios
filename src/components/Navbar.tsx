import React from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setIsMenuOpen } from '../store/uiSlice';

const navItems = [
  { id: 'hero', label: 'Inicio' },
  { id: 'story', label: 'Historia' },
  { id: 'menu', label: 'Menú' },
  { id: 'location', label: 'Ubicación' }
];

const Navbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { activeSection, scrollPosition, isMenuOpen } = useAppSelector((state) => state.ui);
  
  const isScrolled = scrollPosition > 50;

  const scrollToSection = (id: string) => {
    dispatch(setIsMenuOpen(false));
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand */}
        <div 
          className="font-serif font-bold text-2xl tracking-widest text-white cursor-pointer"
          onClick={() => scrollToSection('hero')}
        >
          CAPPADOCIOS
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-sm font-medium tracking-wide transition-colors relative ${
                activeSection === item.id ? 'text-brand-accent' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-2 left-0 w-full h-0.5 bg-brand-accent"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button 
          className="md:hidden text-white"
          onClick={() => dispatch(setIsMenuOpen(!isMenuOpen))}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full glass border-t-0 flex flex-col"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`p-4 text-left border-b border-white/5 font-medium ${
                  activeSection === item.id ? 'text-brand-accent bg-white/5' : 'text-neutral-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
