import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const links = [
  { name: 'Home', path: '#home' },
  { name: 'About', path: '#about' },
  { name: 'Academics', path: '#academics' },
  { name: 'School Life', path: '#school-life' },
  { name: 'Admissions', path: '#admissions' },
  { name: 'Contact', path: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navBackground = isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6';
  const textColor = isScrolled ? 'text-sky-900' : 'text-white';

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-t-4 border-t-rose-500',
        navBackground
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 group">
            <img src="/images/padlet_img_v4_0.jpg" alt="Tiny Turtles Montessori Logo" className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
            <span className={cn('font-serif text-2xl font-bold tracking-tight transition-colors duration-300', textColor)}>
              Tiny Turtles Montessori
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a
                key={link.path}
                href={link.path}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-rose-500',
                  textColor
                )}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#admissions"
              className="bg-rose-500 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-rose-600 transition-colors shadow-sm"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn('focus:outline-none', textColor)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {links.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 rounded-md text-base font-medium text-sky-900 hover:bg-sky-50 hover:text-rose-500"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#admissions"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center bg-rose-500 text-white px-5 py-3 rounded-md text-base font-bold hover:bg-rose-600 transition-colors"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
