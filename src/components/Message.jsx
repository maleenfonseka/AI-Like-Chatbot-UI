import { memo } from 'react';
import './Message.css';

const Message = memo(({ message, isUser, timestamp }) => {
  const timeString = timestamp 
    ? new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`message ${isUser ? 'message-user' : 'message-bot'}`}>
      <div className="message-content">
        {message}
      </div>
      <div className="message-time">
        {timeString}
      </div>
    </div>
  );
});

Message.displayName = 'Message';

export default Message;

