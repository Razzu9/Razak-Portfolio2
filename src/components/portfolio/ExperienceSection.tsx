import { Badge } from '@/components/ui/badge';
import { Briefcase, Calendar, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'Personal Project',
    role: 'Vehicle Safety System & Locater',
    duration: '2023-2024',
    current: false,
    responsibilities: [
      'Developed a comprehensive vehicle safety and location tracking system',
      'Implemented embedded systems design using Arduino or Raspberry Pi',
      'Integrated GPS and GSM technology for real-time location tracking',
      'Built web interface using React or Angular for system monitoring',
      'Utilized Python and MATLAB libraries (NumPy, Pandas) for data processing and analysis',
      'Ensured system reliability and real-time data transmission'
    ]
  },
  {
    company: 'Personal Project',
    role: 'Background-color-changer Website',
    duration: '2023',
    current: false,
    responsibilities: [
      'Created an interactive web application that changes background color on button click',
      'Developed responsive user interface using HTML5 and CSS3',
      'Implemented dynamic functionality with JavaScript for color transitions',
      'Ensured cross-browser compatibility and smooth user experience',
      'Applied modern web development best practices'
    ]
  },
  {
    company: 'SPYPRO SECURITY SOLUTIONS Pvt. Ltd',
    role: 'Data Science Intern',
    duration: 'Oct-Dec 2023',
    current: false,
    responsibilities: [
      'Completed comprehensive Data Science training and certification program',
      'Learned advanced data analysis techniques and machine learning algorithms',
      'Applied data science methodologies to real-world security scenarios',
      'Developed skills in data visualization and predictive modeling',
      'Gained hands-on experience with industry-standard data science tools'
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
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
              Projects & Experience
            </h2>
            <div className="w-40 xl:w-52 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mx-auto rounded-full shadow-2xl shadow-purple-500/60 animate-pulse" />
            <p className="text-lg xl:text-xl text-gray-200 max-w-3xl mx-auto font-light">
              My projects and professional experience
            </p>
          </motion.div>

          {/* Boxless Experience Entries */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-20">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Soft Floating Glow Background */}
                <div className="absolute -inset-8 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl opacity-60 group-hover:opacity-80 transition-opacity duration-1000" />
                <div className="absolute -inset-12 bg-gradient-to-tr from-purple-600/5 to-teal-600/5 blur-3xl opacity-40" />

                <div className="relative flex gap-5 xl:gap-7">
                  {/* Icon - Decreased Size */}
                  <div className="flex-shrink-0 p-4 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-12">
                    <Briefcase className="h-9 w-9 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="text-2xl xl:text-3xl font-bold text-white drop-shadow-xl">
                            {exp.company}
                          </h3>



                          {exp.current && (
                            <Badge className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg animate-pulse">
                              Current
                            </Badge>
                          )}
                        </div>

                        <p className="text-xl xl:text-2xl font-semibold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                          {exp.role}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 text-gray-300">
                        <Calendar className="h-5 w-5 text-purple-300" />
                        <span className="text-base xl:text-lg">{exp.duration}</span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-3">
                      {exp.responsibilities.map((resp, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-4 text-gray-200 group-hover:text-gray-100 transition-all duration-300 hover:translate-x-2"
                        >
                          <span className="text-purple-300 mt-1.5 text-lg">•</span>
                          <span className="text-base xl:text-lg leading-relaxed">{resp}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Subtle Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent mt-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}