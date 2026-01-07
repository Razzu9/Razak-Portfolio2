import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Languages', href: '#languages' },
  { name: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => item.href.substring(1));
      let found = false;

      for (const id of sections) {
        const element = document.getElementById(id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(id);
          found = true;
          break;
        }
      }

      if (!found) setActiveSection('home');
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.substring(1));
    if (!element) return;

    const offset = 100;
    const position = element.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({ top: position, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled
          ? 'bg-black/30 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-black/60'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 xl:px-8">
        <div className="flex items-center justify-between h-20 xl:h-24">

          {/* Logo - Animated Gradient */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('#home')}
            className="relative text-3xl xl:text-4xl font-extrabold tracking-wider bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-2xl animate-text-gradient"
          >
            PORTFOLIO
            <span className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 blur-2xl -z-10 opacity-70" />
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-12">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                whileHover={{ y: -3 }}
                className={`relative text-lg font-medium transition-all duration-500 ${
                  activeSection === item.href.substring(1)
                    ? 'text-white drop-shadow-lg'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.name}

                {/* Animated Gradient Underline */}
                <motion.span
                  className="absolute left-0 right-0 bottom-0 h-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/50"
                  initial={{ width: 0 }}
                  animate={{
                    width: activeSection === item.href.substring(1) ? '100%' : '0%',
                  }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.5 }}
                />
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="xl:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="relative p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:scale-110 transition-all duration-300"
              >
                <Menu className="h-6 w-6 text-white" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-80 bg-black/80 backdrop-blur-2xl border-l border-white/10"
            >
              <div className="flex flex-col gap-4 mt-16 px-6">
                {navItems.map((item) => (
                  <motion.button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative text-2xl font-semibold text-left px-6 py-4 rounded-2xl transition-all duration-500 overflow-hidden group ${
                      activeSection === item.href.substring(1)
                        ? 'text-white'
                        : 'text-gray-300'
                    }`}
                  >
                    <span className="relative z-10">{item.name}</span>

                    {/* Active & Hover Background Glow */}
                    {activeSection === item.href.substring(1) && (
                      <motion.div
                        layoutId="mobileActiveIndicator"
                        className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.4 }}
                    />

                    {/* Left Active Bar */}
                    {activeSection === item.href.substring(1) && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-16 bg-gradient-to-b from-indigo-400 to-pink-400 rounded-r-full" />
                    )}
                  </motion.button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}