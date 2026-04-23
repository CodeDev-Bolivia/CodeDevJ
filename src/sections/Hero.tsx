import { motion } from 'framer-motion';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden
        bg-surface-light dark:bg-surface-dark"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern dark:grid-pattern" />
      <div className="absolute inset-0 grid-pattern-light dark:opacity-0" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px]" />

      {/* Floating Code Elements */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 left-[10%] hidden lg:block text-primary/20 dark:text-primary/10 font-mono text-6xl font-bold select-none"
      >
        {'{ }'}
      </motion.div>
      <motion.div
        animate={{ y: [20, -20, 20], rotate: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-32 right-[10%] hidden lg:block text-accent/20 dark:text-accent/10 font-mono text-5xl font-bold select-none"
      >
        {'</>'}
      </motion.div>
      <motion.div
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 right-[15%] hidden lg:block text-secondary/15 dark:text-secondary/10 font-mono text-4xl font-bold select-none"
      >
        {'( )'}
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8
            bg-primary/10 dark:bg-primary/15 text-primary dark:text-primary-light
            border border-primary/20 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Innovación tecnológica a tu alcance
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight
            font-[family-name:var(--font-heading)]
            text-text-light dark:text-white mb-6"
        >
          <span className="gradient-text">CodeDev</span>
          <br />
          <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            Creamos software moderno
          </span>
          <br />
          <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            y sistemas a medida
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-10
            text-text-light-muted dark:text-text-dark-muted"
        >
          Transformamos ideas en soluciones digitales de alto impacto. Desarrollo web, apps móviles,
          sistemas empresariales y más con tecnología de vanguardia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('#contacto')}
            className="px-8 py-4 rounded-2xl font-semibold text-white text-lg
              bg-gradient-to-r from-primary via-secondary to-accent
              hover:shadow-xl hover:shadow-primary/30
              transition-shadow duration-300 animate-gradient
              w-full sm:w-auto"
          >
            Contáctanos
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('#servicios')}
            className="px-8 py-4 rounded-2xl font-semibold text-lg
              border-2 border-primary/30 dark:border-primary/20
              text-primary dark:text-primary-light
              hover:bg-primary/5 dark:hover:bg-primary/10
              hover:border-primary/50
              transition-all duration-300
              w-full sm:w-auto"
          >
            Ver servicios
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {[
            { value: '50+', label: 'Proyectos entregados' },
            { value: '30+', label: 'Clientes satisfechos' },
            { value: '5+', label: 'Años de experiencia' },
            { value: '99%', label: 'Satisfacción' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-2xl bg-white/50 dark:bg-white/5 backdrop-blur-sm
                border border-gray-200/50 dark:border-white/10"
            >
              <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-text-light-muted dark:text-text-dark-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32
        bg-gradient-to-t from-surface-light dark:from-surface-dark to-transparent" />
    </section>
  );
}
