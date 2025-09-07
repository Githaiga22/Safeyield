import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot,
  User,
  Minimize2,
  Maximize2
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface AIAssistantProps {
  className?: string;
}

const quickQuestions = [
  "What are the risks?",
  "How does the APY work?",
  "What is Aave lending?",
  "Can I withdraw anytime?",
  "How are rewards calculated?",
];

const mockResponses = {
  "What are the risks?": "SafeYield uses battle-tested DeFi protocols (Aave, Curve) and Treasury bills to minimize risk. Your funds are diversified across multiple strategies. However, DeFi carries smart contract risks and potential impermanent loss. All protocols are audited, but crypto investments always carry some risk.",
  
  "How does the APY work?": "Your APY of 7.2% comes from three sources: Aave lending (stable returns), Curve LP rewards (trading fees), and tokenized T-bills (government backing). The rate adjusts based on market conditions but aims to provide consistent, competitive yields.",
  
  "What is Aave lending?": "Aave is a leading DeFi lending protocol where you earn interest by lending your stablecoins to borrowers. It's like a bank but decentralized - highly liquid, well-audited, and has been running safely for years with billions in TVL.",
  
  "Can I withdraw anytime?": "Yes! SafeYield has no lock-up periods. You can withdraw your principal anytime. Rewards are claimable separately. However, staying longer generally means better compounded returns.",
  
  "How are rewards calculated?": "Rewards accrue continuously based on your deposit amount × current APY ÷ 365 days. They compound automatically in your balance. The APY varies with market conditions but targets 5-8% annually.",
};

export function AIAssistant({ className }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      type: "assistant",
      content: "Hi! I'm your SafeYield AI advisor. I can explain our yield strategies, risks, and help you understand how DeFi works. What would you like to know?",
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const response = mockResponses[content as keyof typeof mockResponses] || 
        "That's a great question! SafeYield focuses on providing transparent, secure yield through diversified DeFi strategies. Our allocation across Aave, Curve, and T-bills helps balance risk and returns. Would you like me to explain any specific strategy in more detail?";
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSend = () => {
    if (inputMessage.trim()) {
      sendMessage(inputMessage.trim());
    }
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 h-14 w-14 rounded-full gradient-primary text-white shadow-lg hover:scale-110 transition-transform glow-primary z-50",
          className
        )}
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card 
      className={cn(
        "fixed bottom-6 right-6 w-96 h-[500px] flex flex-col shadow-2xl border-primary/20 z-50 transition-all duration-300",
        isMinimized ? "h-14" : "h-[500px]",
        className
      )}
    >
      <CardHeader className="pb-3 flex-shrink-0 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div>
              <CardTitle className="text-sm">AI Advisor</CardTitle>
              <Badge variant="secondary" className="text-xs">Online</Badge>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-8 w-8 p-0"
            >
              {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {!isMinimized && (
        <>
          <CardContent className="flex-1 overflow-hidden p-0">
            <div className="h-full flex flex-col">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex",
                      message.type === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[80%] rounded-lg p-3 text-sm",
                        message.type === "user"
                          ? "gradient-primary text-white"
                          : "bg-muted"
                      )}
                    >
                      <div className="flex items-start space-x-2">
                        {message.type === "assistant" && (
                          <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        )}
                        {message.type === "user" && (
                          <User className="h-4 w-4 mt-0.5 flex-shrink-0 text-white" />
                        )}
                        <div>{message.content}</div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-muted rounded-lg p-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <Bot className="h-4 w-4" />
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Questions */}
              {messages.length === 1 && (
                <div className="p-4 border-t">
                  <div className="text-xs text-muted-foreground mb-2">Quick questions:</div>
                  <div className="flex flex-wrap gap-1">
                    {quickQuestions.map((question) => (
                      <Button
                        key={question}
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuickQuestion(question)}
                        className="text-xs h-7 hover:bg-primary/10"
                      >
                        {question}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="p-4 border-t">
                <div className="flex space-x-2">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ask about risks, APY, strategies..."
                    className="flex-1 text-sm"
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!inputMessage.trim() || isTyping}
                    size="sm"
                    className="gradient-primary text-white"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </>
      )}
    </Card>
  );
}