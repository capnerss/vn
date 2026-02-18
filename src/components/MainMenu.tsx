import React from 'react';

// Описываем, какие состояния экрана вообще существуют в нашей игре
export type GameState = 'menu' | 'playing' | 'load' | 'settings' | 'gallery';

// Указываем, что компонент MainMenu принимает функцию для смены состояния
interface MainMenuProps {
    setGameState: (state: GameState) => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ setGameState }) => {

    const handleExit = () => {
        // Заглушка для веб-версии
        alert("В браузерной версии нельзя закрыть вкладку скриптом. Здесь будет экран 'Спасибо за игру'.");
    };

    return (
        <div className="menu-container"
            style={{ backgroundImage: `url('/bg/menu_bg.jpg')` }}>
            <h1 className="game-title">Название вашей игры</h1>

            <div className="menu-buttons">
                <button onClick={() => setGameState('playing')}>Старт</button>
                <button onClick={() => setGameState('load')}>Загрузить игру</button>
                <button onClick={() => setGameState('settings')}>Настройки</button>
                <button onClick={() => setGameState('gallery')}>Галерея</button>
                <button onClick={handleExit}>Выход</button>
            </div>
        </div>
    );
};