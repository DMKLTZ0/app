import React, { useState, useRef, useEffect } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Send } from 'lucide-react';

const ChatPanel = ({ messages, onSendMessage }) => {
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage);
      setInputMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const getMessageColor = (type) => {
    switch(type) {
      case 'system': return 'text-yellow-400';
      case 'info': return 'text-cyan-400';
      case 'combat': return 'text-orange-400';
      case 'magic': return 'text-purple-400';
      case 'error': return 'text-red-400';
      case 'trade': return 'text-green-400';
      case 'local': return 'text-white';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gray-900 px-4 py-2 border-b border-gray-700">
        <h3 className="text-sm font-bold text-amber-400">Game Chat</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-1 bg-black">
        {messages.map((msg) => (
          <div key={msg.id} className="text-xs font-mono">
            <span className="text-gray-500">{msg.timestamp}</span>
            {msg.sender && (
              <span className="text-amber-400 ml-2">{msg.sender}:</span>
            )}
            <span className={`ml-2 ${getMessageColor(msg.type)}`}>
              {msg.message}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-2 bg-gray-900 border-t border-gray-700 flex gap-2">
        <Input
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type message..."
          className="flex-1 bg-gray-800 border-gray-600 text-white text-sm"
        />
        <Button
          onClick={handleSend}
          size="sm"
          className="bg-amber-700 hover:bg-amber-600 text-white"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default ChatPanel;
