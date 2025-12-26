import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// Web3Forms Access Key - публичный ключ для отправки форм
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "d1f23ba5-6a8c-4d22-b9e5-7c3f8a1d2e4b";

interface ContactFormProps {
  className?: string;
}

const ContactForm = ({ className }: ContactFormProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Новая заявка с сайта Exploit.By от ${formData.name}`,
          from_name: "Exploit.By Website",
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "Не указан",
          company: formData.company || "Не указана",
          service: formData.service || "Не выбрана",
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        toast({
          title: "Заявка отправлена!",
          description: "Мы свяжемся с вами в ближайшее время.",
        });
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      } else {
        throw new Error(result.message || "Ошибка отправки");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        title: "Ошибка отправки",
        description: "Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className={`p-8 lg:p-10 rounded-2xl bg-card border border-border/50 ${className}`}>
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
          <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
            Спасибо за заявку!
          </h3>
          <p className="text-muted-foreground mb-6">
            Мы получили ваше сообщение и свяжемся с вами в ближайшее время.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline">
            Отправить ещё
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-8 lg:p-10 rounded-2xl bg-card border border-border/50 ${className}`}>
      <h3 className="font-display text-2xl font-semibold text-foreground mb-6">
        Оставить заявку
      </h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
              Имя *
            </label>
            <Input
              id="name"
              value={formData.name}
              onChange={handleChange}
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
              value={formData.company}
              onChange={handleChange}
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
              value={formData.email}
              onChange={handleChange}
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
              value={formData.phone}
              onChange={handleChange}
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
            value={formData.service}
            onChange={handleChange}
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
            value={formData.message}
            onChange={handleChange}
            placeholder="Опишите вашу задачу или вопрос..."
            rows={5}
            required
          />
        </div>

        <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="animate-spin">⏳</span>
              Отправка...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Отправить заявку
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Нажимая кнопку, вы соглашаетесь на обработку персональных данных
        </p>
      </form>
    </div>
  );
};

export default ContactForm;
