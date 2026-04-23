import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SectionHeading from '../components/SectionHeading';
import { socialLinks } from '../data/socials';

export default function SocialMedia() {
  return (
    <SectionWrapper id="redes" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/[0.03] to-transparent dark:via-secondary/[0.05]" />
      <div className="relative">
        <SectionHeading subtitle="Redes sociales" title="Conéctate con nosotros" description="Síguenos en nuestras redes y mantente al día con las novedades." />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {socialLinks.map((s, i) => (
            <motion.a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }} whileHover={{ y: -8, scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className={`group flex flex-col items-center gap-3 p-6 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 hover:border-primary/30 ${s.hoverColor} hover:text-white hover:shadow-xl transition-all duration-300`}>
              <s.icon className={`text-3xl ${s.color} group-hover:text-white transition-colors duration-300`} />
              <span className="text-sm font-medium text-text-light-muted dark:text-text-dark-muted group-hover:text-white transition-colors">{s.name}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
