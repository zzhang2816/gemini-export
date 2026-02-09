'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import ChatMessage from '@/components/ChatMessage';
import { MessageSquare } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedChat) {
      setLoading(true);
      fetch(`/api/chats/${selectedChat}`)
        .then((res) => res.json())
        .then((data) => {
          setMessages(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Error fetching chat:', err);
          setLoading(false);
        });
    } else {
      setMessages([]);
    }
  }, [selectedChat]);

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      <Sidebar selectedChat={selectedChat} onSelectChat={setSelectedChat} />
      <div className="flex-1 flex flex-col overflow-hidden">
        {selectedChat ? (
          <>
            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-gray-400">Loading messages...</div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto">
                  {messages.map((message, index) => (
                    <ChatMessage key={index} message={message} />
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <MessageSquare size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-xl">Select a chat to begin</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

