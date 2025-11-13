"use client";

import { useState, useRef, useEffect, type FormEvent, type ReactNode } from "react";
import {
  Bot,
  CalendarDays,
  Loader2,
  MapPin,
  Send,
  Ticket,
  User,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
  suggestions?: { text: string; icon?: ReactNode }[];
};

const initialSuggestions = [
  { text: "Event Schedule", icon: <CalendarDays className="mr-2 h-4 w-4" /> },
  { text: "Tickets / Pricing", icon: <Ticket className="mr-2 h-4 w-4" /> },
  { text: "Venue Location / Directions", icon: <MapPin className="mr-2 h-4 w-4" /> },
];

const initialMessages: Message[] = [
  {
    id: "1",
    sender: "bot",
    text: "🎟️ Hi! I’m your event assistant. Are you looking for event schedules, ticket info, or venue directions?",
    suggestions: initialSuggestions,
  },
];

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isLoading]);

  const getBotResponse = (userInput: string): Message => {
    const lowerInput = userInput.toLowerCase();
    let responseText = "";

    if (lowerInput.includes("schedule")) {
      responseText = "🗓️ The event starts at 10:00 AM with registration, keynote at 11:00 AM, workshops at 1:00 PM, and closing at 5:00 PM.";
    } else if (lowerInput.includes("ticket") || lowerInput.includes("pricing")) {
      responseText = "🎫 General Admission: $50, VIP: $100. You can reserve tickets at our website.";
    } else if (lowerInput.includes("venue") || lowerInput.includes("location") || lowerInput.includes("direction")) {
      responseText = "📍 The event is at Grand Hall, City Center. Parking is available nearby.";
    } else {
       return {
        id: Date.now().toString(),
        sender: "bot",
        text: "I'm sorry, I can only provide information about the schedule, tickets, and venue. What would you like to know?",
        suggestions: initialSuggestions,
      };
    }

    return {
      id: Date.now().toString(),
      sender: "bot",
      text: `${responseText}\n\nDo you want info on another part of the event?`,
      suggestions: initialSuggestions,
    };
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: text,
    };
    setMessages((prev) => [...prev.map(m => ({...m, suggestions: undefined})), userMessage]);
    setInputValue("");
    setIsLoading(true);

    setTimeout(() => {
      const botResponse = getBotResponse(text);
      setMessages((prev) => [...prev, botResponse]);
      setIsLoading(false);
    }, 1200);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <Card className="w-full max-w-2xl h-[90vh] md:h-[85vh] flex flex-col shadow-2xl rounded-xl">
      <CardHeader className="flex flex-row items-center gap-3 border-b">
        <div className="flex items-center gap-3">
          <Avatar className="border-2 border-primary">
            <AvatarFallback className="bg-primary text-primary-foreground">
              <Bot className="h-6 w-6" />
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <CardTitle className="text-lg font-headline">Eventide Chat</CardTitle>
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Online
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="p-4 sm:p-6 space-y-6">
            {messages.map((message) => (
              <div key={message.id}>
                <div
                  className={cn(
                    "flex items-start gap-3 text-sm",
                    message.sender === "user" && "justify-end"
                  )}
                >
                  {message.sender === "bot" && (
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback className="bg-background">
                        <Bot className="h-5 w-5 text-primary" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      "rounded-lg px-4 py-2 max-w-[80%] whitespace-pre-wrap shadow-md",
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card"
                    )}
                  >
                    <p>{message.text}</p>
                  </div>
                  {message.sender === "user" && (
                    <Avatar className="h-8 w-8 border">
                      <AvatarFallback className="bg-accent text-accent-foreground">
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
                 {message.suggestions && (
                  <div className="mt-4 ml-11 flex flex-col sm:flex-row flex-wrap items-start gap-2">
                      {message.suggestions.map((suggestion, i) => (
                          <Button
                              key={i}
                              variant="outline"
                              size="sm"
                              className="bg-background hover:bg-accent hover:text-accent-foreground justify-start"
                              onClick={() => handleSendMessage(suggestion.text)}
                          >
                              {suggestion.icon}
                              {suggestion.text}
                          </Button>
                      ))}
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3 text-sm">
                <Avatar className="h-8 w-8 border">
                  <AvatarFallback className="bg-background">
                    <Bot className="h-5 w-5 text-primary" />
                  </AvatarFallback>
                </Avatar>
                <div className="rounded-lg px-4 py-3 bg-muted flex items-center shadow-md">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your message..."
            className="flex-1"
            disabled={isLoading}
            autoFocus
          />
          <Button type="submit" size="icon" disabled={isLoading || !inputValue.trim()}>
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
};

export default ChatInterface;
