import { motion } from 'framer-motion';

export default function ProfileSection() {
  return (
    <section
      id="about"
      className="py-20 xl:py-32 px-4 xl:px-8 relative overflow-hidden"
    >
      {/* Animated Flowing Gradient Background – Matching the rest of the site */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 bg-[length:400%_400%] animate-gradient-slow"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Dynamic Floating Orbs – Consistent with Hero & Skills */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-600/30 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-pink-600/20 rounded-full blur-3xl animate-ping delay-300" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl animate-pulse delay-1500" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto relative z-20">
        <div className="max-w-5xl mx-auto space-y-16 xl:space-y-20">

          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6"
          >
            <h2 className="text-5xl xl:text-7xl font-extrabold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-2xl animate-text-gradient">
              About Me
            </h2>
            <div className="w-40 xl:w-52 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mx-auto rounded-full shadow-2xl shadow-purple-500/60 animate-pulse" />
          </motion.div>

          {/* Boxless, Clean, Floating About Content */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative px-6 xl:px-12"
          >
            {/* Subtle floating glow behind the text */}
            <div className="absolute inset-0 -inset-x-12 -inset-y-8 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl scale-90 opacity-70" />
            <div className="absolute inset-0 -inset-x-20 -inset-y-12 bg-gradient-to-tr from-purple-600/5 to-teal-600/5 blur-3xl opacity-50" />

            <div className="relative space-y-8 text-lg xl:text-xl text-gray-200 leading-relaxed font-light max-w-4xl mx-auto">
              <p>
                I am a{' '}
                <span className="font-bold text-purple-300 drop-shadow-md">
                  self-motivated
                </span>{' '}
                and{' '}
                <span className="font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-lg">
                  passionate Frontend Developer
                </span>{' '}
                with a strong foundation in crafting responsive, interactive, and high-performance web applications.
                I specialize in modern technologies including{' '}
                <span className="font-semibold text-white">
                  React.js, JavaScript (ES6+), HTML5, and CSS3
                </span>
                , complemented by styling expertise in{' '}
                <span className="font-semibold text-cyan-300">
                  Tailwind CSS and Bootstrap
                </span>.
              </p>

              <p>
                Driven by a love for pixel-perfect design and seamless user experiences, I continuously explore new tools and best practices to stay ahead in the fast-evolving frontend landscape. My attention to detail, combined with strong problem-solving abilities, allows me to deliver clean, maintainable, and scalable solutions that delight users and meet business objectives.
              </p>

              <p>
                I excel in collaborative settings, working closely with designers, backend engineers, and product teams to turn creative concepts into functional reality. Whether optimizing performance, implementing complex animations, or ensuring cross-browser compatibility, I am dedicated to excellence in every line of code I write.
              </p>

              {/* Soft accent divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent my-10" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Required Keyframes (add to globals.css if not already present) */}
      {/* @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } */}
      {/* .animate-gradient-slow { animation: gradient 25s ease infinite; background-size: 400% 400%; } */}
      {/* .animate-text-gradient { animation: gradient 18s ease infinite; background-size: 400% 400%; } */}
    </section>
  );
}