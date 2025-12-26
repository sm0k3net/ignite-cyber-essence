import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Send } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="relative bg-card border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <Logo size={32} className="text-primary" />
              <span className="font-display text-lg font-bold text-foreground">
                Exploit.By
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Комплексная кибербезопасность и тестирование на проникновение. 
              Защищаем ваш бизнес от киберугроз.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <Send className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-6">Услуги</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/pentest" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Тестирование на проникновение
                </Link>
              </li>
              <li>
                <Link to="/red-team" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Красная команда (Red Team)
                </Link>
              </li>
              <li>
                <Link to="/audit" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Аудит информационной безопасности
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Все услуги →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-6">Компания</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  О компании
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Портфолио
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-6">Контакты</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <a href="mailto:info@exploit.by" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  info@exploit.by
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <a href="tel:+375259090553" className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                    +375 25 909 05 53
                  </a>
                  <a href="tel:+375259090557" className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                    +375 25 909 05 57
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">
                  Республика Беларусь, 220114,<br />
                  г. Минск, ул. Макаенка, д. 12Г, пом. 257
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Exploit.By — ООО "Сайберити", УНП 193792497. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
