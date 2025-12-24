import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import Logo from "@/components/Logo";

const contactInfo = [
  {
    icon: <Mail className="h-6 w-6" />,
    title: "Email",
    value: "info@exploit.by",
    href: "mailto:info@exploit.by",
  },
  {
    icon: <Phone className="h-6 w-6" />,
    title: "Телефон",
    value: "+375 25 909 05 53",
    href: "tel:+375259090553",
  },
  {
    icon: <Phone className="h-6 w-6" />,
    title: "Телефон",
    value: "+375 25 909 05 57",
    href: "tel:+375259090557",
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: "Адрес",
    value: "г. Минск, ул. Макаенка, д. 12Г, пом. 257",
  },
];

const Contacts = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Контакты"
            title="Свяжитесь с нами"
            description="Готовы обсудить ваш проект? Оставьте заявку или свяжитесь с нами любым удобным способом."
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="p-8 lg:p-10 rounded-2xl bg-card border border-border/50">
              <h3 className="font-display text-2xl font-semibold text-foreground mb-6">
                Оставить заявку
              </h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Имя *
                    </label>
                    <Input
                      id="name"
                      placeholder="Ваше имя"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                      Компания
                    </label>
                    <Input
                      id="company"
                      placeholder="Название компании"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@company.com"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Телефон
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+375 XX XXX XX XX"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Интересующая услуга
                  </label>
                  <select
                    id="service"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Выберите услугу</option>
                    <option value="pentest">Тестирование на проникновение</option>
                    <option value="redteam">Красная команда (Red Team)</option>
                    <option value="audit">Аудит информационной безопасности</option>
                    <option value="iso27001">Соответствие ISO 27001</option>
                    <option value="pcidss">Соответствие PCI DSS</option>
                    <option value="other">Другое</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Сообщение *
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Опишите вашу задачу или вопрос..."
                    rows={5}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Отправить заявку
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <div className="mb-10">
                <div className="flex items-center gap-4 mb-6">
                  <Logo size={48} className="text-primary" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Exploit.BY
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      ООО "Сайберити", УНП 193792497
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  Комплексная кибербезопасность и тестирование на проникновение. 
                  Мы помогаем компаниям выявлять и устранять уязвимости до того, 
                  как ими воспользуются злоумышленники.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 p-3 rounded-xl bg-primary/10 text-primary">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">{item.title}</h4>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-3 rounded-xl bg-primary/10 text-primary">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Время работы</h4>
                    <p className="text-muted-foreground">
                      Пн-Пт: 9:00 - 18:00
                    </p>
                  </div>
                </div>
              </div>

              {/* Legal info */}
              <div className="mt-10 p-6 rounded-2xl bg-muted/50 border border-border/50">
                <h4 className="font-display font-semibold text-foreground mb-3">
                  Юридическая информация
                </h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Республика Беларусь, 220114</p>
                  <p>г. Минск, ул. Макаенка, д. 12Г, пом. 257</p>
                  <p>УНП 193792497</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contacts;
