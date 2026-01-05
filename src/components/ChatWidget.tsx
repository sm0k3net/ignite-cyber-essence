import { useState } from "react";
import { MessageCircle, X, Minimize2, Maximize2 } from "lucide-react";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group ${
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
        aria-label="Открыть чат"
      >
        <MessageCircle className="h-6 w-6" />
        {/* Pulse Effect */}
        <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed z-50 bg-card border border-border rounded-2xl shadow-2xl transition-all duration-300 origin-bottom-right overflow-hidden ${
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        } ${
          isExpanded 
            ? "bottom-4 right-4 left-4 top-20 md:left-auto md:top-4 md:w-[500px] md:h-[calc(100vh-2rem)]" 
            : "bottom-6 right-6 w-[380px] max-w-[calc(100vw-3rem)] h-[550px] max-h-[calc(100vh-6rem)]"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center ring-2 ring-primary/30">
                <MessageCircle className="h-5 w-5 text-primary" />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card animate-pulse" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-foreground text-sm">Exploit.By AI</h4>
              <p className="text-xs text-muted-foreground">Онлайн • Powered by n8n</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              aria-label={isExpanded ? "Свернуть" : "Развернуть"}
            >
              {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
              aria-label="Закрыть"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* n8n Chat iframe */}
        <div className="h-[calc(100%-4rem)] bg-background">
          <iframe
            src="https://agent.sm0k3.net/webhook/dada5561-fcaa-4bcb-9908-878da4c1f07a/chat"
            className="w-full h-full border-0"
            title="Exploit.By AI Chat"
            allow="microphone"
          />
        </div>
      </div>
    </>
  );
};

export default ChatWidget;