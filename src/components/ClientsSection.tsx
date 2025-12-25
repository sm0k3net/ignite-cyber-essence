import { ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

const clients = [
  {
    name: "Минский областной исполнительный комитет",
    description: "Орган государственного управления, обеспечивающий развитие Минской области — крупнейшего региона Беларуси.",
    logo: (
      <svg viewBox="0 0 120 60" className="h-12 w-auto">
        <rect x="10" y="15" width="30" height="30" rx="4" fill="currentColor" opacity="0.2"/>
        <path d="M25 20 L25 40 M15 30 L35 30" stroke="currentColor" strokeWidth="2"/>
        <text x="50" y="35" fontSize="10" fill="currentColor" fontWeight="600">МИНОБЛИСПОЛКОМ</text>
      </svg>
    ),
    website: "https://minsk-region.gov.by/",
    industry: "Государственный сектор",
  },
  {
    name: "Белтелеком",
    description: "Национальный оператор электросвязи Республики Беларусь, предоставляющий полный спектр телекоммуникационных услуг.",
    logo: (
      <svg viewBox="0 0 140 50" className="h-10 w-auto">
        <circle cx="20" cy="25" r="12" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.6"/>
        <circle cx="20" cy="25" r="6" fill="currentColor" opacity="0.4"/>
        <text x="40" y="30" fontSize="12" fill="currentColor" fontWeight="600">БЕЛТЕЛЕКОМ</text>
      </svg>
    ),
    website: "https://beltelecom.by/",
    industry: "Телекоммуникации",
  },
  {
    name: "BSB Bank",
    description: "БСБ Банк — один из ведущих коммерческих банков Беларуси, предоставляющий широкий спектр финансовых услуг.",
    logo: (
      <svg viewBox="0 0 120 50" className="h-10 w-auto">
        <rect x="5" y="10" width="35" height="30" rx="4" fill="currentColor" opacity="0.15"/>
        <text x="10" y="32" fontSize="14" fill="currentColor" fontWeight="700">BSB</text>
        <text x="48" y="30" fontSize="10" fill="currentColor" fontWeight="500">Bank</text>
      </svg>
    ),
    website: "https://www.bsb.by/",
    industry: "Финансы",
  },
  {
    name: "TCP-Soft",
    description: "IT-компания, специализирующаяся на разработке ПО, облачных сервисах и IP-телефонии с 15-летним опытом работы.",
    logo: (
      <svg viewBox="0 0 120 50" className="h-10 w-auto">
        <circle cx="12" cy="25" r="4" fill="currentColor" opacity="0.4"/>
        <circle cx="24" cy="25" r="4" fill="currentColor" opacity="0.6"/>
        <text x="35" y="30" fontSize="12" fill="currentColor" fontWeight="600">tcp|soft</text>
      </svg>
    ),
    website: "https://www.tcp-soft.com/",
    industry: "IT",
  },
  {
    name: "Smart Quantum Drive",
    description: "Инновационный стартап в сфере искусственного интеллекта и диагностического оборудования для автомобилей.",
    logo: (
      <svg viewBox="0 0 140 50" className="h-10 w-auto">
        <circle cx="20" cy="25" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
        <circle cx="20" cy="25" r="4" fill="currentColor"/>
        <path d="M30 25 L45 25" stroke="currentColor" strokeWidth="2"/>
        <text x="50" y="30" fontSize="9" fill="currentColor" fontWeight="600">SMART QUANTUM</text>
      </svg>
    ),
    website: "https://smartquantumdrive.com/",
    industry: "AI / Automotive",
  },
];

const ClientsSection = () => {
  return (
    <section className="py-24 bg-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-up">
          <SectionHeading
            badge="Клиенты"
            title="Нам доверяют"
            description="Мы гордимся сотрудничеством с ведущими организациями различных отраслей."
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 100}>
              <a
                href={client.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg h-full"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-muted-foreground group-hover:text-primary transition-colors">
                    {client.logo}
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary mb-3">
                  {client.industry}
                </span>
                
                <h4 className="font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {client.name}
                </h4>
                
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {client.description}
                </p>
              </a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal animation="fade-up" delay={500}>
          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              И многие другие организации, которые доверили нам свою кибербезопасность
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ClientsSection;
