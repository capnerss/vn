import React from 'react';

// Описываем структуру данных игрока
export interface PlayerData {
    level: number;
    money: number;
    stats: {
        strength: number;
        intelligence: number;
        charisma: number;
    };
    // Одежда влияет на картинку
    equipment: {
        outfit: string; // путь к картинке одежды, например '/sprites/player_hoodie.png'
    };
    skills: string[];
    inventory: string[];
}

interface PlayerSheetProps {
    player: PlayerData;
    onClose: () => void;
}

export const PlayerSheet: React.FC<PlayerSheetProps> = ({ player, onClose }) => {
    return (
        <div className="modal-overlay">
            <div className="player-sheet">
                <button className="close-btn" onClick={onClose}>X</button>

                <h2 className="sheet-title">Профиль Персонажа</h2>

                <div className="sheet-content">
                    {/* ЛЕВАЯ КОЛОНКА: Визуал игрока */}
                    <div className="col-visual">
                        <div className="player-avatar-frame">
                            {/* Здесь мы показываем игрока в его текущей одежде */}
                            <img
                                src={player.equipment.outfit}
                                alt="Player"
                                className="player-sprite-img"
                                // Добавляем заглушку, если картинки нет
                                onError={(e) => e.currentTarget.src = 'https://placehold.co/200x400?text=No+Image'}
                            />
                        </div>
                        <div className="level-badge">Ур. {player.level}</div>
                    </div>

                    {/* СРЕДНЯЯ КОЛОНКА: Статы и Скиллы */}
                    <div className="col-stats">
                        <h3>Характеристики</h3>
                        <div className="stat-row">
                            <span>Сила:</span> <span>{player.stats.strength}</span>
                        </div>
                        <div className="stat-row">
                            <span>Интеллект:</span> <span>{player.stats.intelligence}</span>
                        </div>
                        <div className="stat-row">
                            <span>Харизма:</span> <span>{player.stats.charisma}</span>
                        </div>
                        <div className="stat-row">
                            <span>Золото:</span> <span style={{color: 'gold'}}>{player.money} G</span>
                        </div>

                        <h3 style={{marginTop: '20px'}}>Навыки</h3>
                        <div className="skills-list">
                            {player.skills.map((skill, index) => (
                                <span key={index} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </div>

                    {/* ПРАВАЯ КОЛОНКА: Инвентарь */}
                    <div className="col-inventory">
                        <h3>Инвентарь</h3>
                        <div className="inventory-grid">
                            {player.inventory.map((item, index) => (
                                <div key={index} className="inventory-slot" title={item}>
                                    {/* Здесь можно добавить иконки предметов */}
                                    {item.slice(0, 2)}
                                </div>
                            ))}
                            {/* Добиваем пустыми слотами для красоты */}
                            {[...Array(12 - player.inventory.length)].map((_, i) => (
                                <div key={`empty-${i}`} className="inventory-slot empty"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};