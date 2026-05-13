import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Send, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="relative bg-card/80 backdrop-blur-md border-t border-border/30">
      {/* Decorative gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
              <Logo size={36} className="text-primary transition-transform duration-300 group-hover:scale-110" />
              <span className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                Exploit.By
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Комплексная кибербезопасность и тестирование на проникновение. 
              Защищаем ваш бизнес от киберугроз.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/95046349"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-muted/50 text-muted-foreground hover:text-primary-foreground hover:bg-primary border border-border/50 hover:border-primary transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://t.me/exploit_by"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-muted/50 text-muted-foreground hover:text-primary-foreground hover:bg-primary border border-border/50 hover:border-primary transition-all duration-300"
                aria-label="Telegram"
              >
                <Send className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-6 text-sm uppercase tracking-wider">
              Услуги
            </h4>
            <ul className="space-y-3">
              {[
                { to: "/pentest", label: "Тестирование на проникновение" },
                { to: "/red-team", label: "Красная команда (Red Team)" },
                { to: "/audit", label: "Аудит информационной безопасности" },
                { to: "/vulnerability-scan", label: "Сканирование на уязвимости" },
                { to: "/social-engineering", label: "Социальная инженерия" },
              ].map((link) => (
                <li key={link.to}>
                  <Link 
                    to={link.to} 
                    className="group inline-flex items-center gap-1 text-muted-foreground hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-6 text-sm uppercase tracking-wider">
              Компания
            </h4>
            <ul className="space-y-3">
              {[
                { to: "/about", label: "О компании" },
                { to: "/partnership", label: "Партнерство" },
                { to: "/services", label: "Все услуги" },
                { to: "/portfolio", label: "Портфолио" },
                { to: "/contacts", label: "Контакты" },
              ].map((link) => (
                <li key={link.to}>
                  <Link 
                    to={link.to} 
                    className="group inline-flex items-center gap-1 text-muted-foreground hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-6 text-sm uppercase tracking-wider">
              Контакты
            </h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 group">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Mail className="h-4 w-4" />
                </div>
                <a href="mailto:info@exploit.by" className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200 pt-1">
                  info@exploit.by
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="space-y-1 pt-1">
                  <a href="tel:+375259090553" className="block text-muted-foreground hover:text-primary text-sm transition-colors duration-200">
                    +375 25 909 05 53
                  </a>
                  <a href="tel:+375259090557" className="block text-muted-foreground hover:text-primary text-sm transition-colors duration-200">
                    +375 25 909 05 57
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-muted-foreground text-sm pt-1">
                  220114 г. Минск,<br />
                  проспект Независимости, 169
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border/30 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Exploit.By — ООО "Сайберити", УНП 193792497
          </p>
          <p className="text-muted-foreground/60 text-xs">
            Все права защищены
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
