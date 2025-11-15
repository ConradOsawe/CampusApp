import React, { useState, useEffect, useRef } from 'react';
import type { Seller, ChatMessage } from '../types';
import { CloseIcon, SendIcon } from './IconComponents';

interface ChatWidgetProps {
  seller: Seller;
  itemTitle: string;
  messages: ChatMessage[];
  isBotReplying: boolean;
  onSendMessage: (message: string) => void;
  onClose: () => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({
  seller,
  itemTitle,
  messages,
  isBotReplying,
  onSendMessage,
  onClose,
}) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isBotReplying]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  return (
    <div className="fixed bottom-4 right-4 w-full max-w-sm h-[60vh] flex flex-col bg-white rounded-lg shadow-2xl z-50 transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-blue-600 text-white rounded-t-lg">
        <div className="flex items-center space-x-3">
          <img src={seller.avatarUrl} alt={seller.name} className="w-10 h-10 rounded-full border-2 border-white" />
          <div>
            <h3 className="font-bold">{seller.name}</h3>
            <p className="text-xs opacity-80 truncate">re: {itemTitle}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-blue-700">
          <CloseIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'seller' && <img src={seller.avatarUrl} className="w-6 h-6 rounded-full" />}
            <div
              className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-gray-200 text-gray-800 rounded-bl-none'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        {isBotReplying && (
          <div className="flex items-end gap-2 justify-start">
             <img src={seller.avatarUrl} className="w-6 h-6 rounded-full" />
            <div className="px-4 py-2 rounded-2xl bg-gray-200 rounded-bl-none">
                <div className="flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-pulse"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-pulse delay-75"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-pulse delay-150"></span>
                </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t bg-white">
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <button
            type="submit"
            className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
            disabled={!newMessage.trim()}
            aria-label="Send message"
          >
            <SendIcon className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
