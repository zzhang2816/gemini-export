import { useEffect, useState } from 'react';
import { MessageSquare } from 'lucide-react';

interface Chat {
  filename: string;
  title: string;
  messageCount: number;
}

interface SidebarProps {
  selectedChat: string | null;
  onSelectChat: (filename: string) => void;
}

export default function Sidebar({ selectedChat, onSelectChat }: SidebarProps) {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/chats')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log('Fetched chats:', data);
        setChats(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching chats:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-screen">
      <div className="p-4 border-b border-gray-800">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <MessageSquare size={24} />
          Chat History
        </h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="p-4 text-gray-400">Loading chats...</div>
        ) : chats.length === 0 ? (
          <div className="p-4 text-gray-400">No chats found</div>
        ) : (
          <div className="p-2">
            {chats.map((chat) => (
              <button
                key={chat.filename}
                onClick={() => onSelectChat(chat.filename)}
                className={`w-full text-left p-3 rounded-lg mb-1 transition-colors ${
                  selectedChat === chat.filename
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-300 hover:bg-gray-800/50'
                }`}
              >
                <div className="font-medium truncate">{chat.title}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {chat.messageCount} messages
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

