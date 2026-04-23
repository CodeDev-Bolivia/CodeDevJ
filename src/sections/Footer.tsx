import { navItems } from '../data/navigation';
import { socialLinks } from '../data/socials';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-50 dark:bg-surface-darker border-t border-gray-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center text-white font-bold text-sm font-mono">&lt;/&gt;</div>
              <span className="text-xl font-bold font-[family-name:var(--font-heading)] text-text-light dark:text-white">Code<span className="gradient-text">Dev</span></span>
            </div>
            <p className="text-sm text-text-light-muted dark:text-text-dark-muted leading-relaxed">Creamos software moderno y sistemas a medida para impulsar tu negocio.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-text-light dark:text-white uppercase tracking-wider">Navegación</h4>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}><a href={item.href} className="text-sm text-text-light-muted dark:text-text-dark-muted hover:text-primary dark:hover:text-primary-light transition-colors">{item.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-text-light dark:text-white uppercase tracking-wider">Servicios</h4>
            <ul className="space-y-2">
              {['Desarrollo Web', 'Apps Móviles', 'Sistemas', 'APIs', 'Soporte'].map((s) => (
                <li key={s}><a href="#servicios" className="text-sm text-text-light-muted dark:text-text-dark-muted hover:text-primary dark:hover:text-primary-light transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-text-light dark:text-white uppercase tracking-wider">Redes Sociales</h4>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                  className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-white/5 flex items-center justify-center text-text-light-muted dark:text-text-dark-muted hover:bg-primary hover:text-white transition-all">
                  <s.icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-light-muted dark:text-text-dark-muted">© {year} CodeDev. Todos los derechos reservados.</p>
          <p className="text-sm text-text-light-muted dark:text-text-dark-muted">Hecho con <span className="text-red-400">♥</span> por CodeDev</p>
        </div>
      </div>
    </footer>
  );
}
