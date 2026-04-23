import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SectionHeading from '../components/SectionHeading';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

interface FormData { name: string; email: string; subject: string; message: string; }
interface FormErrors { name?: string; email?: string; message?: string; }

const contactInfo = [
  { icon: FaEnvelope, label: 'Email', value: 'contacto@codedev.com', href: 'mailto:contacto@codedev.com' },
  { icon: FaPhone, label: 'Teléfono', value: '+1 (234) 567-890', href: 'tel:+1234567890' },
  { icon: FaMapMarkerAlt, label: 'Ubicación', value: 'Ciudad de Tecnología, País', href: '#' },
];

export default function Contact() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = 'El nombre es requerido';
    if (!form.email.trim()) e.email = 'El email es requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido';
    if (!form.message.trim()) e.message = 'El mensaje es requerido';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }
  };

  const inputClass = `w-full px-4 py-3.5 rounded-xl text-sm bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-text-light dark:text-white placeholder:text-text-light-muted/50 dark:placeholder:text-text-dark-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all`;

  return (
    <SectionWrapper id="contacto">
      <SectionHeading subtitle="Contacto" title="¿Listo para empezar?" description="Cuéntanos tu idea y la convertiremos en realidad." />
      <div className="grid lg:grid-cols-5 gap-10">
        {/* Info */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:col-span-2 space-y-6">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent text-white">
            <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] mb-2">Hablemos de tu proyecto</h3>
            <p className="text-white/80 text-sm mb-8">Estamos listos para ayudarte a crear la solución perfecta para tu negocio.</p>
            <div className="space-y-5">
              {contactInfo.map((c) => (
                <a key={c.label} href={c.href} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center group-hover:bg-white/25 transition-colors">
                    <c.icon className="text-lg" />
                  </div>
                  <div>
                    <div className="text-xs text-white/60">{c.label}</div>
                    <div className="text-sm font-medium">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <input type="text" placeholder="Tu nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <input type="email" placeholder="tu@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
            <input type="text" placeholder="Asunto (opcional)" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={inputClass} />
            <div>
              <textarea placeholder="Cuéntanos sobre tu proyecto..." rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
              className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-lg hover:shadow-primary/30 transition-shadow animate-gradient flex items-center justify-center gap-2">
              <FaPaperPlane /> Enviar mensaje
            </motion.button>
            {sent && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center text-green-500 text-sm font-medium">
                ✓ ¡Mensaje enviado con éxito! Te contactaremos pronto.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
