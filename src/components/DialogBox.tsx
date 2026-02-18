import React, { useState, useEffect, useRef } from 'react';
import type {Choice} from '../data/storyEvents'; // Импортируем тип Choice
// Импортируем тип Choice

interface DialogBoxProps {
    characterName?: string;
    text: string;
    choices?: Choice[]; // Принимаем выборы
    onNext: () => void;
    onChoice: (choice: Choice) => void; // Функция при клике на выбор
}

export const DialogBox: React.FC<DialogBoxProps> = ({ characterName, text, choices, onNext, onChoice }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(true);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        setDisplayedText('');
        setIsTyping(true);
        let currentIndex = 0;

        timerRef.current = setInterval(() => {
            if (currentIndex < text.length) {
                currentIndex++;
                setDisplayedText(text.slice(0, currentIndex));
            } else {
                if (timerRef.current) clearInterval(timerRef.current);
                setIsTyping(false);
            }
        }, 30);

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [text]);

    const handleClick = () => {
        if (isTyping) {
            // Если текст печатается - выводим целиком
            if (timerRef.current) clearInterval(timerRef.current);
            setDisplayedText(text);
            setIsTyping(false);
        } else {
            // ВАЖНО: Если есть выборы, блокируем обычный клик по окну!
            if (choices && choices.length > 0) return;

            onNext();
        }
    };

    return (
        <div className="dialog-box-wrapper">

            {/* Показываем выборы ТОЛЬКО когда текст допечатался */}
            {!isTyping && choices && choices.length > 0 && (
                <div className="choices-container">
                    {choices.map((choice, index) => (
                        <button
                            key={index}
                            className="choice-btn"
                            onClick={() => onChoice(choice)} // Обработка клика по кнопке
                        >
                            {choice.text}
                        </button>
                    ))}
                </div>
            )}

            <div className="dialog-box-container" onClick={handleClick}>
                {characterName && <div className="character-name">{characterName}</div>}
                <div className="dialog-text">{displayedText}</div>
                {/* Индикатор ▼ мигает только если нет выборов */}
                {!isTyping && (!choices || choices.length === 0) && <div className="next-indicator">▼</div>}
            </div>
        </div>
    );
};