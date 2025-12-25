import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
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
            <ContactForm />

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
