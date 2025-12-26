import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: 1,
    text: "Здравствуйте! 👋 Я виртуальный помощник Exploit.By. Чем могу помочь?",
    isBot: true,
    timestamp: new Date(),
  },
];

const quickReplies = [
  "Какие услуги вы предоставляете?",
  "Сколько стоит пентест?",
  "Как с вами связаться?",
];

const botResponses: Record<string, string> = {
  "услуги": "Мы предоставляем полный спектр услуг по кибербезопасности:\n\n• Тестирование на проникновение (веб, мобильные, сетевые)\n• Red Team операции\n• Аудит информационной безопасности\n• Соответствие стандартам (ISO 27001, PCI DSS, НЦЗПД)\n\nХотите узнать подробнее о какой-либо услуге?",
  "стоимость": "Стоимость наших услуг зависит от объёма и сложности проекта. Для получения точного расчёта рекомендуем заполнить форму на странице контактов или позвонить нам.\n\n📞 +375 25 909 05 53\n📧 info@exploit.by",
  "цена": "Стоимость наших услуг зависит от объёма и сложности проекта. Для получения точного расчёта рекомендуем заполнить форму на странице контактов или позвонить нам.\n\n📞 +375 25 909 05 53\n📧 info@exploit.by",
  "пентест": "Мы проводим различные виды тестирования на проникновение:\n\n• Веб-приложения\n• Мобильные приложения (iOS/Android)\n• Сетевая инфраструктура\n• API\n• Облачные сервисы\n\nИспользуем методологии OWASP, PTES и собственные наработки.",
  "связаться": "Связаться с нами можно несколькими способами:\n\n📞 +375 25 909 05 53\n📞 +375 25 909 05 57\n📧 info@exploit.by\n\n📍 г. Минск, ул. Макаенка, д. 12Г, пом. 257\n\nРаботаем Пн-Пт с 9:00 до 18:00",
  "контакт": "Связаться с нами можно несколькими способами:\n\n📞 +375 25 909 05 53\n📞 +375 25 909 05 57\n📧 info@exploit.by\n\n📍 г. Минск, ул. Макаенка, д. 12Г, пом. 257\n\nРаботаем Пн-Пт с 9:00 до 18:00",
  "red team": "Red Team — это имитация реальных атак для проверки защищённости организации.\n\nМы используем:\n• Социальную инженерию\n• Фишинговые атаки\n• Технические атаки\n• Физическое проникновение\n\nЦель — проверить готовность вашей команды к реальным угрозам.",
  "аудит": "Мы проводим аудиты на соответствие:\n\n• ISO 27001\n• PCI DSS\n• Требованиям НЦЗПД\n• Внутренним политикам безопасности\n\nПо результатам предоставляем детальный отчёт с рекомендациями.",
};

const getBotResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase();
  
  for (const [keyword, response] of Object.entries(botResponses)) {
    if (lowerMessage.includes(keyword)) {
      return response;
    }
  }
  
  return "Спасибо за ваш вопрос! Для получения детальной консультации рекомендую связаться с нашими специалистами:\n\n📞 +375 25 909 05 53\n📧 info@exploit.by\n\nМы с радостью ответим на все ваши вопросы!";
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: text.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: getBotResponse(text),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
        aria-label="Открыть чат"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] bg-card border border-border rounded-2xl shadow-2xl transition-all duration-300 origin-bottom-right ${
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-primary/5 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-primary" />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground text-sm">Exploit.By</h4>
              <p className="text-xs text-muted-foreground">Онлайн</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
            >
              <Minimize2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="h-[350px] overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${
                  message.isBot
                    ? "bg-muted text-foreground rounded-bl-md"
                    : "bg-primary text-primary-foreground rounded-br-md"
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-muted p-3 rounded-2xl rounded-bl-md">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        {messages.length <= 2 && (
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => handleSendMessage(reply)}
                  className="px-3 py-1.5 text-xs font-medium rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Введите сообщение..."
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={!inputValue.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ChatWidget;
