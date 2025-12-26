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
import { Card, CardContent } from "@/components/ui/card";

const clients = [
  {
    name: "Государственное учреждение",
    description: "Орган государственного управления, обеспечивающий реализацию ключевых государственных программ и развитие региональной инфраструктуры.",
    icon: <Landmark className="h-12 w-12 text-primary" />,
    industry: "Государственный сектор",
  },
  {
    name: "Телекоммуникационный оператор",
    description: "Крупнейший провайдер связи, предоставляющий услуги передачи данных, доступа в интернет и цифрового телевидения.",
    icon: <Wifi className="h-12 w-12 text-primary" />,
    industry: "Телекоммуникации",
  },
  {
    name: "Коммерческий банк",
    description: "Один из ведущих банков страны, предлагающий инновационные финансовые продукты и сервисы для бизнеса и частных клиентов.",
    icon: <Building2 className="h-12 w-12 text-primary" />,
    industry: "Финансы",
  },
  {
    name: "IT-компания",
    description: "Разработчик программного обеспечения, специализирующийся на создании высоконагруженных систем и облачных решений.",
    icon: <Monitor className="h-12 w-12 text-primary" />,
    industry: "IT",
  },
  {
    name: "AI Стартап",
    description: "Инновационная компания, разрабатывающая решения на базе искусственного интеллекта для автоматизации бизнес-процессов.",
    icon: <Cpu className="h-12 w-12 text-primary" />,
    industry: "AI / Tech",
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
            description="Мы гордимся сотрудничеством с ведущими организациями различных отраслей, обеспечивая их цифровую безопасность."
          />
        </ScrollReveal>

        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent className="-ml-4">
              {clients.map((client, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                      <CardContent className="flex flex-col items-start p-6 h-full">
                        <div className="mb-6 p-3 rounded-xl bg-primary/10 text-primary">
                          {client.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-foreground">{client.name}</h3>
                        <div className="mb-4 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                          {client.industry}
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {client.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="-left-12" />
              <CarouselNext className="-right-12" />
            </div>
            <div className="flex justify-center gap-2 mt-8 md:hidden">
               {/* Mobile navigation hints could go here if needed, but swipe works */}
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
