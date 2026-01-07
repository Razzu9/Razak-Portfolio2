import { Button } from '@/components/ui/button';
import { Download, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const scrollToContact = () => {
  const element = document.getElementById('contact');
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

const handleDownloadResume = () => {
  const link = document.createElement('a');
  link.href = '/AbdulRazak resume.pdf'; // Make sure your PDF is in /public/AbdulRazak resume.pdf
  link.download = 'Abdul_Razak_Shaik_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 xl:px-8 overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-[length:400%_400%] animate-gradient-slow"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Enhanced Animated Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-0" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-pink-500/15 rounded-full blur-3xl animate-ping delay-300" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1500" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left Column - Text Content (Reduced Text Sizes) */}
            <div className="space-y-6 xl:space-y-6 text-center lg:text-left">

              {/* Greeting - Smaller */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="text-base xl:text-lg text-indigo-200 font-light tracking-widest uppercase"
              >
                Hello, I'm
              </motion.p>

              {/* Name - Slightly Reduced */}
              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9 }}
                viewport={{ once: true }}
                className="text-4xl xl:text-6xl font-extrabold leading-tight tracking-tight"
              >
                ABDUL RAZAK
                <br />
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-2xl animate-text-gradient">
                  SHAIK
                </span>
              </motion.h1>

              {/* Professional Title - Reduced */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-2xl xl:text-4xl font-bold text-white drop-shadow-2xl"
              >
                Graduated in Computer Science Engineering
              </motion.h2>

              {/* Tagline - Smaller & Tighter */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
                className="text-base xl:text-xl text-gray-200 max-w-3xl mx-auto lg:mx-0 leading-relaxed font-light"
              >
                Highly motivated Computer Science Engineering student seeking opportunities to gain practical work experience,
                enhance skills in a professional setting, and apply knowledge in dynamic environments.
              </motion.p>

              {/* CTA Buttons - Slightly Smaller */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.7 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 pt-6"
              >
                <Button
                  size="lg"
                  onClick={scrollToContact}
                  className="group relative overflow-hidden w-full sm:w-auto px-10 py-7 text-lg font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 shadow-2xl shadow-indigo-500/50 transition-all duration-500 hover:scale-105 active:scale-95"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <Mail className="h-6 w-6" />
                    Get In Touch
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleDownloadResume}
                  className="group w-full sm:w-auto px-10 py-7 text-lg font-semibold border-2 border-purple-400/50 bg-transparent text-white hover:bg-purple-500/10 hover:border-pink-300 hover:shadow-2xl hover:shadow-purple-400/40 transition-all duration-500 hover:scale-105"
                >
                  <Download className="h-6 w-6 group-hover:translate-y-[-4px] transition-transform duration-300" />
                  <span className="ml-3">Resume</span>
                </Button>
              </motion.div>
            </div>

            {/* Right Column - Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse blur-xl opacity-50 scale-110" />
                
                <div className="relative w-80 h-80 xl:w-96 xl:h-96 scale-[1.09] rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                 <img
                  src="/images/Razak.jpeg"
                  alt="Abdul Razak Shaik"
                  className="w-full h-full object-cover"
                  />
                  </div>


                <div className="absolute -top-4 -right-4 w-8 h-8 bg-indigo-500 rounded-full animate-bounce" />
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full animate-ping" />
                <div className="absolute top-1/4 -left-6 w-4 h-4 bg-pink-500 rounded-full animate-pulse" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}