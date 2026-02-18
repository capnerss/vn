import React from 'react';

// Описываем, что компонент принимает путь к картинке
interface CharacterProps {
    spritePath?: string; // Знак вопроса означает, что картинки может и не быть (герой ушел)
}

export const Character: React.FC<CharacterProps> = ({ spritePath }) => {
    // Если путь к картинке не передали, вообще ничего не рисуем на экране
    if (!spritePath) return null;

    return (
        <div className="character-container">
            {/* Выводим саму картинку */}
            <img src={spritePath} alt="Character" className="character-sprite" />
        </div>
    );
};