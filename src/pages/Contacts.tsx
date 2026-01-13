import { Mail, Phone, MapPin, Clock, ExternalLink, Shield, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import ScrollReveal from "@/components/ScrollReveal";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import YandexMap from "@/components/YandexMap";
import contactsBg from "@/assets/contacts-bg.jpg";

const contactInfo = [
  { icon: <Mail className="h-6 w-6" />, title: "Email", value: "info@exploit.by", href: "mailto:info@exploit.by" },
  { icon: <Phone className="h-6 w-6" />, title: "Телефон", value: "+375 25 909 05 53", href: "tel:+375259090553" },
  { icon: <Phone className="h-6 w-6" />, title: "Телефон", value: "+375 25 909 05 57", href: "tel:+375259090557" },
  { icon: <MapPin className="h-6 w-6" />, title: "Адрес", value: "220114 г. Минск, проспект Независимости, 169" },
];

const quickLinks = [
  { title: "Тестирование на проникновение", href: "/pentest", icon: <Shield className="h-5 w-5" /> },
  { title: "Red Team операции", href: "/red-team", icon: <Users className="h-5 w-5" /> },
  { title: "Аудит безопасности", href: "/audit", icon: <Award className="h-5 w-5" /> },
];

const Contacts = () => {
  return (
    <Layout>
      <HeroSection
        badge="Контакты"
        title="Свяжитесь с нами"
        description="Готовы обсудить ваш проект? Свяжитесь с нами любым удобным способом."
        backgroundImage={contactsBg}
      />

      <section className="py-24 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <ScrollReveal>
              <div className="space-y-8">
                <div className="mb-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-2xl bg-primary/10">
                      <Logo size={48} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-foreground">Exploit.By</h3>
                      <p className="text-muted-foreground">ООО "Сайберити", УНП 193792497</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Комплексная кибербезопасность и тестирование на проникновение. Мы помогаем компаниям выявлять и устранять уязвимости прежде, чем ими воспользуются злоумышленники.
                  </p>
                </div>

                {/* Contact Items */}
                <div className="space-y-5">
                  {contactInfo.map((item, index) => (
                    <div 
                      key={index} 
                      className="group flex items-start gap-4 p-4 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-300"
                    >
                      <div className="flex-shrink-0 p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground mb-1">{item.title}</h4>
                        {item.href ? (
                          <a 
                            href={item.href} 
                            className="text-muted-foreground hover:text-primary transition-colors text-lg font-medium flex items-center gap-2 group/link"
                          >
                            {item.value}
                            <ExternalLink className="h-4 w-4 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-200" />
                          </a>
                        ) : (
                          <p className="text-muted-foreground text-lg">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {/* Working Hours */}
                  <div className="group flex items-start gap-4 p-4 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-300">
                    <div className="flex-shrink-0 p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">Время работы</h4>
                      <p className="text-muted-foreground text-lg">Пн-Пт: 9:00 - 18:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column - Quick Links & Legal Info */}
            <ScrollReveal delay={0.2}>
              <div className="space-y-8">
                {/* Quick Links */}
                <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border/50">
                  <h4 className="font-display text-xl font-semibold text-foreground mb-6">Наши услуги</h4>
                  <div className="space-y-3">
                    {quickLinks.map((link, index) => (
                      <Link
                        key={index}
                        to={link.href}
                        className="group flex items-center gap-4 p-4 rounded-xl bg-card/80 border border-border/30 hover:border-primary/30 hover:bg-card transition-all duration-300"
                      >
                        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                          {link.icon}
                        </div>
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {link.title}
                        </span>
                        <ExternalLink className="h-4 w-4 ml-auto text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                      </Link>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-border/50">
                    <Button asChild className="w-full" size="lg">
                      <Link to="/services">
                        Все услуги
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Legal Info */}
                <div className="p-8 rounded-3xl bg-card border border-border/50">
                  <h4 className="font-display text-xl font-semibold text-foreground mb-6">Юридическая информация</h4>
                  <div className="space-y-4 text-muted-foreground">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Полное наименование</p>
                        <p>Общество с ограниченной ответственностью "Сайберити"</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">УНП</p>
                        <p>193792497</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Офис</p>
                        <p>220114 г. Минск, проспект Независимости, 169</p>
                        <p className="font-medium text-foreground">Юридический адрес</p>
                        <p>220114, Республика Беларусь г. Минск Первомайский район ул. Макаенка 12Г пом. 257</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Офис</p>
                        <p>220114 г. Минск, проспект Независимости, 169</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                Наш офис на карте
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Мы находимся в Минске, недалеко от станции метро "Борисовский тракт"
              </p>
            </div>
            
            <div className="max-w-5xl mx-auto">
              <YandexMap className="h-[450px] rounded-2xl shadow-2xl shadow-primary/10" />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Contacts;
