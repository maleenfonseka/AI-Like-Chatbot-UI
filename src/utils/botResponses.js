// Predefined bot response scripts
export const getBotResponse = (userMessage) => {
  const message = userMessage.toLowerCase().trim();

  // Command shortcuts
  if (message.startsWith('/')) {
    return handleCommand(message);
  }

  // Keyword-based responses
  if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
    return "Hello! How can I help you today?";
  }

  if (message.includes('how are you')) {
    return "I'm doing well, thank you for asking! How about you?";
  }

  if (message.includes('name')) {
    return "I'm an AI assistant chatbot. You can call me ChatBot!";
  }

  if (message.includes('help')) {
    return "I'm here to help! You can ask me questions or use commands like /help, /clear, /time, or /joke.";
  }

  if (message.includes('time')) {
    return `The current time is ${new Date().toLocaleTimeString()}.`;
  }

  if (message.includes('date')) {
    return `Today's date is ${new Date().toLocaleDateString()}.`;
  }

  if (message.includes('weather')) {
    return "I don't have access to real-time weather data, but I hope it's a beautiful day where you are!";
  }

  if (message.includes('thank')) {
    return "You're welcome! Is there anything else I can help you with?";
  }

  if (message.includes('bye') || message.includes('goodbye')) {
    return "Goodbye! Have a great day!";
  }

  if (message.includes('joke')) {
    const jokes = [
      "Why don't scientists trust atoms? Because they make up everything!",
      "Why did the scarecrow win an award? He was outstanding in his field!",
      "Why don't eggs tell jokes? They'd crack each other up!",
      "What do you call a fake noodle? An impasta!",
      "Why did the math book look so sad? Because it had too many problems!"
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  // Default responses
  const defaultResponses = [
    "That's interesting! Tell me more.",
    "I understand. Can you elaborate?",
    "Thanks for sharing that with me.",
    "I see. What else would you like to know?",
    "That's a good point. Let me think about that.",
    "I appreciate your input. Anything else on your mind?"
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};

const handleCommand = (command) => {
  switch (command) {
    case '/help':
      return "Available commands:\n/help - Show this help message\n/clear - Clear chat history\n/time - Show current time\n/date - Show current date\n/joke - Tell a random joke\n/about - About this chatbot";
    
    case '/clear':
      return "CLEAR_COMMAND"; // Special flag for clearing
    
    case '/time':
      return `Current time: ${new Date().toLocaleTimeString()}`;
    
    case '/date':
      return `Today's date: ${new Date().toLocaleDateString()}`;
    
    case '/joke':
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything!",
        "Why did the scarecrow win an award? He was outstanding in his field!",
        "Why don't eggs tell jokes? They'd crack each other up!"
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    
    case '/about':
      return "I'm a front-end chatbot interface with message streaming, typing indicators, and conversation history. I use predefined response scripts to simulate an AI conversation experience.";
    
    default:
      return "Unknown command. Type /help to see available commands.";
  }
};

// Simulate streaming response
export const streamBotResponse = async (response, onChunk) => {
  const words = response.split(' ');
  for (let i = 0; i < words.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 50)); // 50ms delay between words
    onChunk(words.slice(0, i + 1).join(' '));
  }
};

