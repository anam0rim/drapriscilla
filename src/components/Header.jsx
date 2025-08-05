import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X, Sparkles } from 'lucide-react';

const Header = ({ onNavClick, onScheduleClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { id: 'about', label: 'Sobre' },
    { id: 'treatments', label: 'Tratamentos' },
    { id: 'first-visit', label: 'Primeira Consulta' },
    { id: 'parent-tips', label: 'Dicas para Pais' },
    { id: 'contact', label: 'Contato' },
  ];
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setIsMenuOpen(false);
    onNavClick(id);
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
            onClick={() => onNavClick('hero')}
            style={{ cursor: 'pointer' }}
          >
            <Sparkles className="text-brand-pink mr-2" />
            <span className="font-display text-xl md:text-2xl text-brand-heading">
              Dra. Priscilla Lisboa
              <span className="hidden sm:inline text-brand-blue"> – Odontopediatria</span>
            </span>
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map(link => (
              <button key={link.id} onClick={() => handleLinkClick(link.id)} className="font-sans font-semibold text-brand-text hover:text-brand-pink transition-colors">
                {link.label}
              </button>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
             <Button onClick={onScheduleClick} className="hidden lg:flex bg-brand-yellow hover:bg-yellow-400 text-brand-heading font-bold shadow-pastel-yellow hover:shadow-lg transition-all transform hover:scale-105">
                Agendamento
            </Button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-brand-heading z-50">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="lg:hidden absolute top-0 left-0 w-full h-screen bg-baby-blue-50/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center space-y-8">
              {navLinks.map(link => (
                <button key={link.id} onClick={() => handleLinkClick(link.id)} className="font-display text-3xl text-brand-heading hover:text-brand-pink transition-colors">
                  {link.label}
                </button>
              ))}
              <Button onClick={onScheduleClick} size="lg" className="mt-8 bg-brand-yellow hover:bg-yellow-400 text-brand-heading font-bold text-xl px-10 py-8 rounded-full shadow-pastel-yellow">
                Agendamento
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;