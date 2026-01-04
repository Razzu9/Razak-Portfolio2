import { Lightbulb, BookOpen, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const traits = [
  {
    title: 'Self-Motivator',
    description:
      'Driven by passion and commitment to continuous improvement and excellence in every project.',
    icon: Target,
  },
  {
    title: 'Continuous Learner',
    description:
      'Always exploring new technologies and best practices to stay current in the evolving tech landscape.',
    icon: BookOpen,
  },
  {
    title: 'Problem Solving & Attention to Detail',
    description:
      'Analytical mindset with keen eye for detail, ensuring high-quality, bug-free solutions.',
    icon: Lightbulb,
  },
];

export default function PersonalitySection() {
  return (
    <section
      id="personality"
      className="py-20 xl:py-32 px-4 xl:px-8 relative overflow-hidden"
    >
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

      <div className="container mx-auto relative z-20">
        <div className="max-w-6xl mx-auto space-y-16 xl:space-y-20">

          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6"
          >
            <h2 className="text-5xl xl:text-7xl font-extrabold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-2xl animate-text-gradient">
              Personality Traits
            </h2>
            <div className="w-40 xl:w-52 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mx-auto rounded-full shadow-2xl shadow-purple-500/60 animate-pulse" />
            <p className="text-lg xl:text-xl text-gray-200 max-w-3xl mx-auto font-light">
              What drives me as a developer and professional
            </p>
          </motion.div>

          {/* Boxless Horizontal Trait Items */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 xl:gap-16">
            {traits.map((trait, index) => {
              const Icon = trait.icon;

              return (
                <motion.div
                  key={trait.title}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="group relative w-full max-w-md"
                >
                  {/* Soft Floating Glow */}
                  <div className="absolute -inset-6 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl opacity-60 group-hover:opacity-80 transition-opacity duration-1000" />
                  <div className="absolute -inset-10 bg-gradient-to-tr from-purple-600/5 to-teal-600/5 blur-3xl opacity-40" />

                  <div className="relative flex flex-col items-center text-center space-y-8 p-8 xl:p-10">
                    {/* Smaller Icon */}
                    <div className="p-5 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-12">
                      <Icon className="h-14 w-14 text-white" />
                    </div>

                    <h3 className="text-2xl xl:text-3xl font-bold text-white drop-shadow-xl">
                      {trait.title}
                    </h3>

                    <p className="text-base xl:text-lg text-gray-200 leading-relaxed max-w-sm">
                      {trait.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Keyframes (ensure in globals.css) */}
      {/* @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } */}
      {/* .animate-gradient-slow { animation: gradient 25s ease infinite; background-size: 400% 400%; } */}
      {/* .animate-text-gradient { animation: gradient 18s ease infinite; background-size: 400% 400%; } */}
    </section>
  );
}