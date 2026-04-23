import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SectionHeading from '../components/SectionHeading';
import { FaRocket, FaUsers, FaLightbulb } from 'react-icons/fa';

const values = [
  {
    icon: FaRocket,
    title: 'Innovación',
    description: 'Utilizamos las tecnologías más avanzadas del mercado para crear soluciones que marcan la diferencia.',
  },
  {
    icon: FaUsers,
    title: 'Colaboración',
    description: 'Trabajamos codo a codo con nuestros clientes, entendiendo sus necesidades y superando expectativas.',
  },
  {
    icon: FaLightbulb,
    title: 'Excelencia',
    description: 'Cada línea de código que escribimos busca la calidad, eficiencia y escalabilidad de tus proyectos.',
  },
];

export default function About() {
  return (
    <SectionWrapper id="nosotros">
      <SectionHeading
        subtitle="Quiénes somos"
        title="Tu socio tecnológico de confianza"
        description="Somos un equipo apasionado por la tecnología, dedicado a transformar ideas en soluciones digitales innovadoras."
      />

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
        {/* Left: Visual */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3]
            bg-gradient-to-br from-primary via-secondary to-accent p-[2px]">
            <div className="w-full h-full rounded-3xl bg-surface-light dark:bg-surface-dark p-8 flex items-center justify-center">
              {/* Code window mockup */}
              <div className="w-full rounded-2xl bg-gray-100 dark:bg-surface-darker border border-gray-200 dark:border-white/10 overflow-hidden shadow-2xl">
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-200 dark:bg-white/5 border-b border-gray-300 dark:border-white/10">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="ml-3 text-xs text-text-light-muted dark:text-text-dark-muted font-mono">codedev.tsx</span>
                </div>
                <div className="p-5 font-mono text-sm leading-relaxed">
                  <div>
                    <span className="text-purple-500 dark:text-purple-400">const</span>{' '}
                    <span className="text-blue-600 dark:text-blue-400">CodeDev</span>{' '}
                    <span className="text-text-light-muted dark:text-text-dark-muted">=</span>{' '}
                    <span className="text-yellow-600 dark:text-yellow-400">{'() => {'}</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-purple-500 dark:text-purple-400">return</span>{' '}
                    <span className="text-yellow-600 dark:text-yellow-400">{'('}</span>
                  </div>
                  <div className="ml-8">
                    <span className="text-emerald-600 dark:text-emerald-400">{'<Solution'}</span>
                  </div>
                  <div className="ml-12">
                    <span className="text-cyan-600 dark:text-cyan-400">quality</span>
                    <span className="text-text-light-muted dark:text-text-dark-muted">=</span>
                    <span className="text-amber-600 dark:text-amber-400">"premium"</span>
                  </div>
                  <div className="ml-12">
                    <span className="text-cyan-600 dark:text-cyan-400">innovation</span>
                    <span className="text-text-light-muted dark:text-text-dark-muted">=</span>
                    <span className="text-amber-600 dark:text-amber-400">"always"</span>
                  </div>
                  <div className="ml-12">
                    <span className="text-cyan-600 dark:text-cyan-400">passion</span>
                    <span className="text-text-light-muted dark:text-text-dark-muted">=</span>
                    <span className="text-amber-600 dark:text-amber-400">{'{true}'}</span>
                  </div>
                  <div className="ml-8">
                    <span className="text-emerald-600 dark:text-emerald-400">{'/>'}</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-yellow-600 dark:text-yellow-400">{')'}</span>
                    <span className="text-text-light-muted dark:text-text-dark-muted">;</span>
                  </div>
                  <div>
                    <span className="text-yellow-600 dark:text-yellow-400">{'}'}</span>
                    <span className="text-text-light-muted dark:text-text-dark-muted">;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-4 -right-4 px-5 py-3 rounded-2xl
              bg-white dark:bg-surface-card shadow-xl border border-gray-200 dark:border-white/10"
          >
            <div className="text-2xl font-bold gradient-text">5+</div>
            <div className="text-xs text-text-light-muted dark:text-text-dark-muted">Años de experiencia</div>
          </motion.div>
        </motion.div>

        {/* Right: Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-heading)] mb-6
            text-text-light dark:text-white">
            Más que código,
            <span className="gradient-text"> creamos experiencias</span>
          </h3>
          <p className="text-text-light-muted dark:text-text-dark-muted mb-6 leading-relaxed">
            En <strong className="text-primary dark:text-primary-light">CodeDev</strong> nos especializamos
            en el desarrollo de software a medida, sistemas empresariales y soluciones tecnológicas que
            impulsan el crecimiento de nuestros clientes.
          </p>
          <p className="text-text-light-muted dark:text-text-dark-muted mb-8 leading-relaxed">
            Nuestro equipo de profesionales combina experiencia técnica con visión estratégica
            para ofrecer productos digitales de la más alta calidad, siguiendo las mejores
            prácticas de la industria y las tecnologías más modernas del mercado.
          </p>

          <div className="flex flex-wrap gap-3">
            {['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Flutter'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-xl text-sm font-medium
                  bg-primary/5 dark:bg-primary/10 text-primary dark:text-primary-light
                  border border-primary/15 dark:border-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Values */}
      <div className="grid md:grid-cols-3 gap-6">
        {values.map((value, i) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            whileHover={{ y: -6 }}
            className="p-8 rounded-2xl
              bg-white dark:bg-white/5
              border border-gray-200 dark:border-white/10
              hover:border-primary/30 dark:hover:border-primary/30
              hover:shadow-xl hover:shadow-primary/5
              transition-all duration-300 group"
          >
            <div className="w-14 h-14 rounded-2xl mb-5 flex items-center justify-center
              bg-gradient-to-br from-primary/10 to-accent/10
              dark:from-primary/20 dark:to-accent/20
              group-hover:from-primary/20 group-hover:to-accent/20
              transition-all duration-300">
              <value.icon className="text-2xl text-primary dark:text-primary-light" />
            </div>
            <h4 className="text-lg font-bold mb-2 text-text-light dark:text-white">
              {value.title}
            </h4>
            <p className="text-text-light-muted dark:text-text-dark-muted text-sm leading-relaxed">
              {value.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
