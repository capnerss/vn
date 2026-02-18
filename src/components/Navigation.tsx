import React from 'react';
import { LOCATIONS, type LocationId } from '../data/locations';

interface NavigationProps {
    currentLocationId: LocationId;
    onMove: (id: LocationId) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentLocationId, onMove }) => {
    // Получаем список всех локаций и группируем их, чтобы вывести кнопки.
    // Для простоты пока выведем. ВСЕ доступные локации списком, сгруппированным по зонам

    const zones = ['Дом', 'Улица', 'Школа', 'Интернет-кафе', 'Торговый центр', 'Кибер арена'];

    return (
        <div className="navigation-panel">
            <h3>Карта города</h3>
            <div className="nav-grid">
                {zones.map(zone => (
                    <div key={zone} className="nav-zone">
                        <div className="zone-title">{zone}</div>
                        <div className="zone-buttons">
                            {Object.values(LOCATIONS)
                                .filter(loc => loc.type === zone)
                                .map(loc => (
                                    <button
                                        key={loc.id}
                                        className={`nav-btn ${currentLocationId === loc.id ? 'active' : ''}`}
                                        onClick={() => onMove(loc.id)}
                                        disabled={currentLocationId === loc.id}
                                    >
                                        {loc.name}
                                    </button>
                                ))
                            }
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};