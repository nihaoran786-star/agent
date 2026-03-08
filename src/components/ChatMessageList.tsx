import { useEffect, useRef } from "react";
import { Message } from "../types";
import { ChatMessageItem } from "./ChatMessageItem";

interface ChatMessageListProps {
  messages: Message[];
}

export function ChatMessageList({ messages }: ChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Use a small timeout to ensure DOM has updated before scrolling
    const timeoutId = setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 100);
    
    return () => clearTimeout(timeoutId);
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth">
      {messages.map((msg) => (
        <ChatMessageItem key={msg.id} message={msg} />
      ))}
      <div ref={bottomRef} className="h-4" />
    </div>
  );
}
