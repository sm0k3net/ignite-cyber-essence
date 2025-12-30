import { Building2, Landmark, Wifi, Monitor, Cpu } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const clients = [
  {
    name: "Государственное учреждение",
    description: "Орган государственного управления, обеспечивающий реализацию ключевых государственных программ и развитие региональной инфраструктуры.",
    icon: <Landmark className="h-10 w-10" />,
    industry: "Государственный сектор",
  },
  {
    name: "Телекоммуникационный оператор",
    description: "Крупнейший провайдер связи, предоставляющий услуги передачи данных, доступа в интернет и цифрового телевидения.",
    icon: <Wifi className="h-10 w-10" />,
    industry: "Телекоммуникации",
  },
  {
    name: "Коммерческий банк",
    description: "Один из ведущих банков страны, предлагающий инновационные финансовые продукты и сервисы для бизнеса и частных клиентов.",
    icon: <Building2 className="h-10 w-10" />,
    industry: "Финансы",
  },
  {
    name: "IT-компания",
    description: "Разработчик программного обеспечения, специализирующийся на создании высоконагруженных систем и облачных решений.",
    icon: <Monitor className="h-10 w-10" />,
    industry: "IT",
  },
  {
    name: "AI Стартап",
    description: "Инновационная компания, разрабатывающая решения на базе искусственного интеллекта для автоматизации бизнес-процессов.",
    icon: <Cpu className="h-10 w-10" />,
    industry: "AI / Tech",
  },
];

const ClientsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-card/50 backdrop-blur-sm relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal animation="fade-up">
          <SectionHeading
            badge="Клиенты"
            title="Нам доверяют"
            description="Мы гордимся сотрудничеством с ведущими организациями различных отраслей, обеспечивая их цифровую безопасность."
          />
        </ScrollReveal>

        <div className="mt-14">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent className="-ml-4 lg:-ml-6">
              {clients.map((client, index) => (
                <CarouselItem key={index} className="pl-4 lg:pl-6 md:basis-1/2 lg:basis-1/3">
                  <div className="h-full">
                    <div className="h-full p-6 lg:p-8 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/40 hover:border-primary/40 transition-all duration-300 shadow-card hover:shadow-card-hover group">
                      <div className="mb-6 p-4 rounded-xl bg-primary/10 text-primary inline-flex group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow">
                        {client.icon}
                      </div>
                      <h3 className="font-display text-lg lg:text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                        {client.name}
                      </h3>
                      <div className="mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-secondary/80 text-secondary-foreground border border-border/30">
                        {client.industry}
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {client.description}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="-left-12 lg:-left-14 border-border/50 hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" />
              <CarouselNext className="-right-12 lg:-right-14 border-border/50 hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" />
            </div>
          </Carousel>
          
          {/* Mobile swipe hint */}
          <div className="flex justify-center gap-2 mt-8 md:hidden">
            <span className="text-muted-foreground text-xs">Свайпните для просмотра →</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
