import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SectionHeading from '../components/SectionHeading';
import { services } from '../data/services';

export default function Services() {
  return (
    <SectionWrapper id="servicios" className="relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent dark:via-primary/[0.05]" />

      <div className="relative">
        <SectionHeading
          subtitle="Nuestros servicios"
          title="Soluciones tecnológicas integrales"
          description="Ofrecemos una amplia gama de servicios de desarrollo de software para impulsar tu negocio al siguiente nivel."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-8 rounded-2xl
                bg-white dark:bg-white/[0.03]
                border border-gray-200 dark:border-white/10
                hover:border-primary/40 dark:hover:border-primary/30
                hover:shadow-2xl hover:shadow-primary/10
                transition-all duration-500 overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0
                group-hover:opacity-5 transition-opacity duration-500`} />

              {/* Glow corner */}
              <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full
                bg-gradient-to-br ${service.color} opacity-0 blur-3xl
                group-hover:opacity-20 transition-opacity duration-500`} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center
                  bg-gradient-to-br ${service.color} text-white
                  shadow-lg group-hover:shadow-xl group-hover:scale-110
                  transition-all duration-300`}>
                  <service.icon className="text-2xl" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 font-[family-name:var(--font-heading)]
                  text-text-light dark:text-white group-hover:text-primary dark:group-hover:text-primary-light
                  transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-text-light-muted dark:text-text-dark-muted text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Arrow indicator */}
                <div className="mt-5 flex items-center gap-2 text-sm font-medium
                  text-primary dark:text-primary-light opacity-0 group-hover:opacity-100
                  transform translate-x-[-10px] group-hover:translate-x-0
                  transition-all duration-300">
                  Saber más
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
