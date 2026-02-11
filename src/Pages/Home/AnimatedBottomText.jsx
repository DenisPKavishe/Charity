import { useState, useEffect } from 'react';

export default function TypewriterText() {
    const texts = [
        "Gods Plan Charity Season 04",
        "Join us in making a difference",
        "Every donation counts",
        "Together we can change lives"
    ];

    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);

    useEffect(() => {
        const handleTyping = () => {
            const fullText = texts[currentTextIndex];

            if (!isDeleting) {
                // Typing
                if (currentText.length < fullText.length) {
                    setCurrentText(fullText.substring(0, currentText.length + 1));
                    setTypingSpeed(150);
                } else {
                    // Pause before deleting
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                // Deleting
                if (currentText.length > 0) {
                    setCurrentText(fullText.substring(0, currentText.length - 1));
                    setTypingSpeed(100);
                } else {
                    // Move to next text
                    setIsDeleting(false);
                    setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
                }
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);

        return () => clearTimeout(timer);
    }, [currentText, isDeleting, currentTextIndex, typingSpeed, texts]);

    return (
        <div className="flex items-center justify-center px-4 py-2 text-gray-900">
            <a href="#" className="inline-block text-center">
                <p className="text-center font-medium text-blue-700">
                    {currentText}
                    <span className="animate-pulse">|</span>
                </p>
            </a>
        </div>
    );
}