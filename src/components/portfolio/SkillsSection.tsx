import { Badge } from '@/components/ui/badge';
import { Code2, Database, Users, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['HTML', 'CSS'],
    color: 'from-indigo-500 to-purple-500',
    glow: 'shadow-indigo-500/50',
  },
  {
    title: 'Backend',
    icon: Code2,
    skills: ['Java'],
    color: 'from-purple-500 to-pink-500',
    glow: 'shadow-purple-500/50',
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['SQL'],
    color: 'from-pink-500 to-teal-500',
    glow: 'shadow-pink-500/50',
  },
  {
    title: 'Other Skills',
    icon: Lightbulb,
    skills: ['Java', 'PHP'],
    color: 'from-teal-500 to-indigo-500',
    glow: 'shadow-teal-500/50',
  },
  {
    title: 'Soft Skills',
    icon: Users,
    skills: ['Leadership', 'Creativity', 'Time Management', 'Communication'],
    color: 'from-indigo-500 to-purple-500',
    glow: 'shadow-indigo-500/50',
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 xl:py-32 px-4 xl:px-8 relative overflow-hidden"
    >
      {/* Animated Flowing Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 bg-[length:400%_400%] animate-gradient-slow"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Dynamic Floating Orbs */}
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
              Technical Skills
            </h2>
            <div className="w-40 xl:w-52 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mx-auto rounded-full shadow-2xl shadow-purple-500/60 animate-pulse" />
            <p className="text-lg xl:text-xl text-gray-200 max-w-3xl mx-auto font-light">
              Proficient in modern frontend technologies and tools to deliver clean, scalable, and visually stunning web applications
            </p>
          </motion.div>

          {/* Skills Grid - Boxless, Clean Floating Style */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 xl:gap-20">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  {/* Subtle Floating Glow Background (no hard box) */}
                  <div className="absolute inset-0 -inset-8 bg-gradient-to-br from-white/5 to-transparent blur-3xl scale-75 group-hover:scale-100 transition-transform duration-1000 opacity-60" />
                  <div className={`absolute -inset-4 bg-gradient-to-br ${category.color} blur-3xl opacity-40 group-hover:opacity-70 transition-opacity duration-1000 ${category.glow}`} />

                  <div className="relative space-y-8 text-center">
                    <div className="flex flex-col items-center gap-6">
                      <div className={`p-6 rounded-3xl bg-gradient-to-br ${category.color} shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-6`}>
                        <Icon className="h-14 w-14 text-white" />
                      </div>
                      <h3 className="text-2xl xl:text-3xl font-bold text-white drop-shadow-xl">
                        {category.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="px-5 py-3 text-sm xl:text-base font-medium bg-white/10 border border-white/20 text-white backdrop-blur-md hover:bg-white/20 hover:scale-110 hover:shadow-xl transition-all duration-400"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Combined Skills - Clean Tag Cloud Style (no box) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <h3 className="text-3xl xl:text-4xl font-bold text-center text-white mb-12 drop-shadow-2xl bg-gradient-to-r from-indigo-300 to-pink-300 bg-clip-text text-transparent">
              Complete Skill Arsenal
            </h3>
            <div className="flex flex-wrap justify-center gap-6 px-8">
              {skillCategories.flatMap((cat) => cat.skills).map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.15, rotate: [0, 5, -5, 0] }}
                >
                  <Badge
                    className="px-7 py-4 text-base xl:text-lg font-semibold bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 border border-white/30 text-white backdrop-blur-md hover:from-purple-500/30 hover:to-teal-500/30 hover:shadow-2xl hover:shadow-purple-500/60 transition-all duration-500"
                  >
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Keep these keyframes in globals.css */}
      {/* @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } */}
      {/* .animate-gradient-slow { animation: gradient 25s ease infinite; background-size: 400% 400%; } */}
      {/* .animate-text-gradient { animation: gradient 18s ease infinite; background-size: 400% 400%; } */}
    </section>
  );
}