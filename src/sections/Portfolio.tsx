import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/projects';
import { FaExternalLinkAlt } from 'react-icons/fa';

export default function Portfolio() {
  return (
    <SectionWrapper id="portafolio">
      <SectionHeading
        subtitle="Portafolio"
        title="Proyectos destacados"
        description="Una selección de nuestros trabajos más recientes que demuestran nuestra experiencia y calidad."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="group rounded-2xl overflow-hidden
              bg-white dark:bg-white/[0.03]
              border border-gray-200 dark:border-white/10
              hover:border-primary/30 dark:hover:border-primary/30
              hover:shadow-2xl hover:shadow-primary/10
              transition-all duration-500"
          >
            {/* Project Header / Visual */}
            <div className={`relative h-48 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between`}>
              {/* Pattern overlay */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id={`grid-${i}`} width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-${i})`} />
                </svg>
              </div>

              <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium
                  bg-white/20 text-white backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              {/* Floating icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="relative z-10 self-end"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm
                  flex items-center justify-center text-white
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaExternalLinkAlt />
                </div>
              </motion.div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-lg font-bold mb-2 font-[family-name:var(--font-heading)]
                text-text-light dark:text-white group-hover:text-primary dark:group-hover:text-primary-light
                transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-text-light-muted dark:text-text-dark-muted mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium
                      bg-gray-100 dark:bg-white/5 text-text-light-muted dark:text-text-dark-muted
                      border border-gray-200 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
