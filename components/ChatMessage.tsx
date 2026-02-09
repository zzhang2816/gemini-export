'use client';

import MarkdownRenderer from './MarkdownRenderer';
import { User, Bot } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex gap-4 p-6 ${
        isUser
          ? 'bg-gray-800/30'
          : 'bg-gray-900/30'
      } border-b border-gray-800/50`}
    >
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? 'bg-blue-600' : 'bg-purple-600'
        }`}
      >
        {isUser ? (
          <User size={18} className="text-white" />
        ) : (
          <Bot size={18} className="text-white" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold mb-3 text-gray-400">
          {isUser ? 'You' : 'Gemini'}
        </div>
        <div className="text-gray-100">
          <MarkdownRenderer content={message.content} />
        </div>
      </div>
    </div>
  );
}

