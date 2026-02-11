import React, { useState, useEffect } from 'react';

const TypingAnimation = () => {
  const words = ['Hope', 'Love', 'Happiness'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[currentWordIndex];

      if (!isDeleting) {
        // Typing
        if (currentText.length < currentWord.length) {
          setCurrentText(currentWord.substring(0, currentText.length + 1));
          setTypingSpeed(150);
        } else {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting
        if (currentText.length > 0) {
          setCurrentText(currentWord.substring(0, currentText.length - 1));
          setTypingSpeed(100);
        } else {
          // Finished deleting, move to next word
          setIsDeleting(false);
          setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
          setTypingSpeed(500);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed, words]);

  return (
    <div className="flex items-center justify-start bg-gray-50">
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
          <span className="text-blue-600 inline-flex items-center">
            {currentText}
            <span className="animate-pulse ml-1 w-1 h-12 md:h-16 bg-teal-600 inline-block"></span>
          </span>
        </h1>
      </div>
    </div>
  );
};

export default TypingAnimation;