import { Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const scrollToSection = (href: string) => {
  const element = document.getElementById(href.substring(1));
  if (element) {
    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' }
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {/* Unified Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 bg-[length:400%_400%] animate-gradient-slow"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Consistent Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/30 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-pink-600/20 rounded-full blur-3xl animate-ping delay-300" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl animate-pulse delay-1500" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 xl:px-8 py-12 xl:py-16 relative z-20">
        <div className="max-w-7xl mx-auto">

          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 xl:gap-20 mb-12">

            {/* Brand & Social Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl xl:text-3xl font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-xl animate-text-gradient">
                  Naga Veerendra Kumar Kambala
                </h3>
                <p className="mt-4 text-base xl:text-lg text-gray-300 max-w-sm font-light">
                  Frontend Developer passionate about crafting immersive, responsive, and high-performance web experiences.
                </p>
              </div>

              {/* Social Icons - Smaller & More Subtle */}
              <div className="flex items-center gap-5">
                {[
                  {
                    Icon: Linkedin,
                    href: "https://www.linkedin.com/in/kambala-naga-veerendra-kumar-35921134a",
                    label: "LinkedIn"
                  },
                  {
                    Icon: Mail,
                    href: "mailto:kambalanaga18@gmail.com",
                    label: "Email"
                  },
                  {
                    Icon: Phone,
                    href: "tel:+916281825284",
                    label: "Phone"
                  }
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    className="group p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-500 hover:scale-110 hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:shadow-xl hover:shadow-purple-500/40"
                  >
                    <Icon className="h-6 w-6 text-white group-hover:text-purple-300 transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-xl xl:text-2xl font-semibold text-white drop-shadow-md">
                Quick Links
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {quickLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-base xl:text-lg text-gray-300 hover:text-purple-300 transition-all duration-300 hover:translate-x-2 inline-flex items-center gap-2"
                  >
                    <span className="text-purple-400">→</span> {link.name}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-xl xl:text-2xl font-semibold text-white drop-shadow-md">
                Get in Touch
              </h3>
              <div className="space-y-5 text-base xl:text-lg text-gray-300 font-light">
                <p className="leading-relaxed">
                  Jaggayyapet,<br />
                  Andhra Pradesh, India
                </p>

                <a
                  href="mailto:kambalanaga18@gmail.com"
                  className="block hover:text-pink-300 transition-colors duration-300"
                >
                  kambalanaga18@gmail.com
                </a>

                <a
                  href="tel:+916281825284"
                  className="block hover:text-purple-300 transition-colors duration-300"
                >
                  +91 6281825284
                </a>
              </div>
            </motion.div>
          </div>

          {/* Divider & Copyright */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col xl:flex-row justify-between items-center gap-4 text-center xl:text-left">
              <p className="text-base text-gray-400">
                © 2026 Naga Veerendra Kumar Kambala. All rights reserved.
              </p>
              <p className="text-sm text-gray-500">
                Crafted with passion & code
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes reminder (ensure in globals.css) */}
      {/* @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } */}
      {/* .animate-gradient-slow { animation: gradient 25s ease infinite; background-size: 400% 400%; } */}
      {/* .animate-text-gradient { animation: gradient 18s ease infinite; background-size: 400% 400%; } */}
    </footer>
  );
}