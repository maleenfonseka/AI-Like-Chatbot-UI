import { useState, useEffect, useCallback, useMemo } from 'react';
import ChatContainer from './components/ChatContainer';
import InputArea from './components/InputArea';
import { getBotResponse, streamBotResponse } from './utils/botResponses';
import { saveMessages, loadMessages, clearMessages } from './utils/localStorage';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // Load messages from localStorage on mount
  useEffect(() => {
    const savedMessages = loadMessages();
    if (savedMessages.length > 0) {
      setMessages(savedMessages);
    } else {
      // Welcome message
      const welcomeMessage = {
        id: Date.now(),
        text: "Hello! I'm your AI chatbot assistant. How can I help you today?",
        isUser: false,
        timestamp: Date.now()
      };
      setMessages([welcomeMessage]);
    }
  }, []);

  // Save messages to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      saveMessages(messages);
    }
  }, [messages]);

  // Memoize the send message handler to prevent unnecessary re-renders
  const handleSendMessage = useCallback(async (userText) => {
    // Add user message
    const userMessage = {
      id: Date.now(),
      text: userText,
      isUser: true,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);

    // Check for clear command
    const response = getBotResponse(userText);
    if (response === 'CLEAR_COMMAND') {
      setMessages([]);
      clearMessages();
      // Add new welcome message after clearing
      setTimeout(() => {
        const welcomeMessage = {
          id: Date.now(),
          text: "Chat history cleared! How can I help you?",
          isUser: false,
          timestamp: Date.now()
        };
        setMessages([welcomeMessage]);
      }, 100);
      return;
    }

    // Show typing indicator
    setIsTyping(true);

    // Simulate delay before bot response
    await new Promise(resolve => setTimeout(resolve, 500));

    // Stream bot response
    let botMessageId = Date.now();
    let currentBotText = '';

    await streamBotResponse(response, (chunk) => {
      currentBotText = chunk;
      setMessages(prev => {
        const existingBotMessage = prev.find(msg => msg.id === botMessageId);
        if (existingBotMessage) {
          return prev.map(msg =>
            msg.id === botMessageId
              ? { ...msg, text: chunk }
              : msg
          );
        } else {
          return [...prev, {
            id: botMessageId,
            text: chunk,
            isUser: false,
            timestamp: Date.now()
          }];
        }
      });
    });

    setIsTyping(false);
  }, []);

  // Memoize messages to prevent unnecessary re-renders
  const memoizedMessages = useMemo(() => messages, [messages]);

  return (
    <div className="app">
      <div className="chat-header">
        <h1>AI Chatbot</h1>
        <p className="subtitle">Type /help for available commands</p>
      </div>
      <div className="chat-wrapper">
        <ChatContainer 
          messages={memoizedMessages} 
          isTyping={isTyping} 
        />
        <InputArea 
          onSendMessage={handleSendMessage} 
          disabled={isTyping}
        />
      </div>
    </div>
  );
}

export default App;
