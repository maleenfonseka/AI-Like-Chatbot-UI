import { memo } from 'react';
import './TypingIndicator.css';

const TypingIndicator = memo(() => {
  return (
    <div className="typing-indicator">
      <div className="typing-bubble">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
});

TypingIndicator.displayName = 'TypingIndicator';

export default TypingIndicator;

