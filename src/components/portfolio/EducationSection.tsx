import { GraduationCap, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const education = [
  {
    institution: 'AMRITA SAI INSTITUTE OF SCIENCE AND TECHNOLOGY',
    degree: 'COMPUTER SCIENCE ENGINEERING (BTECH)',
    duration: '2021 - 2025',
    type: 'Graduated'
  },
  {
    institution: 'S.A.V & N.V.J.R JUNIOR COLLEGE',
    degree: 'Intermediate (MPC)',
    duration: '2019 - 2021',
    type: 'Higher Secondary'
  }
];

export default function EducationSection() {
  return (
    <section
      id="education"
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
              Education
            </h2>
            <div className="w-40 xl:w-52 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mx-auto rounded-full shadow-2xl shadow-purple-500/60 animate-pulse" />
            <p className="text-lg xl:text-xl text-gray-200 max-w-3xl mx-auto font-light">
              My academic journey and qualifications
            </p>
          </motion.div>

          {/* Boxless Education Timeline – Clean & Floating */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-20">
            {education.map((edu, index) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Soft Floating Glow */}
                <div className="absolute -inset-6 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl opacity-60 group-hover:opacity-80 transition-opacity duration-1000" />
                <div className="absolute -inset-10 bg-gradient-to-tr from-purple-600/5 to-teal-600/5 blur-3xl opacity-40" />

                <div className="relative flex gap-6 xl:gap-8">
                  {/* Icon */}
                  <div className="flex-shrink-0 p-5 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-12">
                    <GraduationCap className="h-12 w-12 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-4">
                    <h3 className="text-2xl xl:text-3xl font-bold text-white drop-shadow-xl">
                      {edu.institution}
                    </h3>

                    <div className="flex items-center gap-3 text-gray-300">
                      <Calendar className="h-5 w-5 text-purple-300" />
                      <span className="text-base xl:text-lg">{edu.duration}</span>
                    </div>

                    <p className="text-xl xl:text-2xl font-semibold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                      {edu.degree}
                    </p>

                    {/* Subtle divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent mt-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Ensure these keyframes are in your globals.css */}
      {/* @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } } */}
      {/* .animate-gradient-slow { animation: gradient 25s ease infinite; background-size: 400% 400%; } */}
      {/* .animate-text-gradient { animation: gradient 18s ease infinite; background-size: 400% 400%; } */}
    </section>
  );
}