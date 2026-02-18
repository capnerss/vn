import { useState, useEffect } from 'react'; // <-- ДОБАВЬТЕ useEffect
import { MainMenu, type GameState } from './components/MainMenu';
import { DialogBox } from './components/DialogBox';
import { Character } from './components/Character';
import { PlayerSheet, type PlayerData } from './components/PlayerSheet';
import { Navigation } from './components/Navigation';
import { LOCATIONS, type LocationId } from './data/locations';
// --- НОВОЕ ИМПОРТИРОВАНИЕ ---
import { STORY_EVENTS, type Scene } from './data/storyEvents';
import './App.css';
// Добавьте эти типы куда-нибудь наверх файла, после импортов
export type TimeOfDay = 'Утро' | 'День' | 'Вечер' | 'Ночь';
export type DayType = 'Будни' | 'Выходные';

// Небольшой тестовый сценарий


function App() {
  const [currentScreen, setCurrentScreen] = useState<GameState>('menu');
  const [isPlayerSheetOpen, setPlayerSheetOpen] = useState(false);
  // --- НОВОЕ: Состояния для локаций ---
  const [currentLocation, setCurrentLocation] = useState<LocationId>('home_hero'); // Стартуем в комнате героя
  const [isMapOpen, setIsMapOpen] = useState(false); // Открыта ли карта
  const [gameState, setGameState] = useState({
      dayNumber: 1, // Какой по счету день игры
      dayType: 'Будни' as DayType,
      timeOfDay: 'Утро' as TimeOfDay,
  });
  // Функция для перемотки времени (вызывается, когда герой ложится спать или делает долгое действие)
  const advanceTime = () => {
     setGameState(prev => {
          let newTime = prev.timeOfDay;
          let newDayNum = prev.dayNumber;
          let newDayType = prev.dayType;
          if (newTime === 'Утро') newTime = 'День';
          else if (newTime === 'День') newTime = 'Вечер';
          else if (newTime === 'Вечер') newTime = 'Ночь';
          else if (newTime === 'Ночь') {
              newTime = 'Утро';
              newDayNum += 1;
              newDayType = (newDayNum % 7 === 6 || newDayNum % 7 === 0) ? 'Выходные' : 'Будни';
          }
          return { dayNumber: newDayNum, dayType: newDayType, timeOfDay: newTime };
      });
  };

  // ------------------------------
  const [playerStats, setPlayerStats] = useState<PlayerData>({
    level: 1,
    money: 100,
    stats: { strength: 5, intelligence: 7, charisma: 3 },
    equipment: {
        // Пока поставьте путь к любой картинке, например к Алисе,
        // или загрузите картинку игрока (например 'hero_default.png')
        outfit: '/sprites/alice.png'
    },
    skills: ["Красноречие", "Взлом"],
    inventory: ["Ключ", "Зелье", "Фонарик"]
  });
  const [activeScene, setActiveScene] = useState<Scene | null>(null); // Текущая сцена
  const [currentDialogIndex, setCurrentDialogIndex] = useState(0);    // Номер фразы
  const [playedScenes, setPlayedScenes] = useState<string[]>([]);     // Список пройденных сцен

  // Этот эффект срабатывает КАЖДЫЙ РАЗ, когда игрок меняет локацию или время
  useEffect(() => {
      // Если сцена уже идет, не прерываем её
      if (activeScene) return;

      // Ищем подходящую сцену в базе
      const availableScene = STORY_EVENTS.find(scene => {
          // 1. Совпадает ли локация?
          const isCorrectLocation = scene.triggerLocation === currentLocation;
          // 2. Совпадает ли время (если оно указано в сцене)?
          const isCorrectTime = !scene.triggerTime || scene.triggerTime === gameState.timeOfDay;
          // 3. Совпадает ли день недели?
          const isCorrectDay = !scene.triggerDayType || scene.triggerDayType === gameState.dayType;
          // 4. Играли ли мы уже в эту сцену?
          const isNotPlayed = !playedScenes.includes(scene.id);

          return isCorrectLocation && isCorrectTime && isCorrectDay && isNotPlayed;
      });

      // Если нашли подходящую сцену — запускаем её!
      if (availableScene) {
          setTimeout(() => {
              setActiveScene(availableScene);
              setCurrentDialogIndex(0);
          }, 0);
      }
  }, [currentLocation, gameState, playedScenes, activeScene]);
  // Функция для перехода к следующей фразе
  const handleNextLine = () => {
      if (!activeScene) return;

      const currentLineData = activeScene.dialogues[currentDialogIndex];

      // Если мы кликаем, а у текущей фразы есть выборы - мы игнорируем клик.
      // Игрок ОБЯЗАН нажать на кнопку выбора. (Это защита от случайных кликов).
      if (currentLineData.choices && currentLineData.choices.length > 0) {
          return;
      }

      // 1. Проверяем, есть ли явное указание, куда идти дальше (nextId)
      if (currentLineData.nextId) {
          const nextIndex = activeScene.dialogues.findIndex(d => d.id === currentLineData.nextId);
          if (nextIndex !== -1) {
              setCurrentDialogIndex(nextIndex);
          } else {
              console.error(`Ошибка: Фраза с id "${currentLineData.nextId}" не найдена!`);
          }
      }
      // 2. Если nextId нет, проверяем, не последняя ли это фраза вообще в массиве (как в старых линейных диалогах)
      else if (currentDialogIndex < activeScene.dialogues.length - 1 && !activeScene.dialogues[currentDialogIndex + 1].id) {
          // Это "костыль" для совместимости с простыми диалогами без id и nextId (например, разговор за завтраком)
          setCurrentDialogIndex(prev => prev + 1);
      }
      // 3. Если nextId нет, и следующая фраза имеет свой ID (значит это чужая ветка) — ЗАКАНЧИВАЕМ СЦЕНУ!
      else {
          setPlayedScenes(prev => [...prev, activeScene.id]);
          setActiveScene(null);
      }
  };
  // --- НОВОЕ: Обработка выбора ---
  const handleChoice = (choice: import('./data/storyEvents').Choice) => {
      if (!activeScene) return;

      if (choice.nextLineId) {
          // Ищем индекс фразы, у которой id совпадает с тем, куда мы хотим прыгнуть
          const nextIndex = activeScene.dialogues.findIndex(d => d.id === choice.nextLineId);
          if (nextIndex !== -1) {
              setCurrentDialogIndex(nextIndex); // Прыгаем на нужную фразу!
          } else {
              console.error(`Ошибка: Фраза с id "${choice.nextLineId}" не найдена в сцене!`);
          }
      } else {
          // Если nextLineId пустой, выбор просто завершает сцену
          setPlayedScenes(prev => [...prev, activeScene.id]);
          setActiveScene(null);
      }
  };
  // Функция для получения фона текущей локации
  // Если картинки нет, вернет дефолтную (чтобы не было белого экрана)
  const getBackground = () => `url('${LOCATIONS[currentLocation].background}')`;

  return (
    <div className="app-wrapper">

      {/* --- МЕНЮ КАРТЫ (Поверх всего, если открыто) --- */}
      {isMapOpen && (
        <div className="modal-overlay">
            <Navigation
                currentLocationId={currentLocation}
                onMove={(newLoc) => {
                    setCurrentLocation(newLoc);
                    setIsMapOpen(false); // Закрываем карту после выбора
                }}
            />
            <button className="close-btn" onClick={() => setIsMapOpen(false)} style={{top: '5%', right: '5%'}}>X</button>
        </div>
      )}

      {isPlayerSheetOpen && (
        <PlayerSheet player={playerStats} onClose={() => setPlayerSheetOpen(false)} />
      )}

      {currentScreen === 'menu' && (
        <MainMenu setGameState={setCurrentScreen} />
      )}

      {currentScreen === 'playing' && (
        <div
            className="playing-screen"
            style={{
                backgroundImage: getBackground(),
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transition: 'background-image 0.5s ease-in-out'
            }}
        >

          {/* Информационная панель */}
          <div className="info-panel" style={{
              position: 'absolute', top: 20, left: 20,
              background: 'rgba(0,0,0,0.7)', padding: '10px 15px',
              borderRadius: 8, color: '#fff', fontSize: '1.1rem',
              border: '1px solid #4a90e2', zIndex: 10
          }}>
              <div>📍 {LOCATIONS[currentLocation].name}</div>
              <div style={{ color: '#ffd700', marginTop: '5px', fontSize: '0.9rem' }}>
                  📅 День {gameState.dayNumber} ({gameState.dayType}) | 🕒 {gameState.timeOfDay}
              </div>
          </div>

          <div className="ui-hud">
             <button className="hud-btn" onClick={() => setPlayerSheetOpen(true)}>
                🎒 Персонаж
             </button>

             {/* Важная деталь: отключаем карту и время, пока идет диалог! */}
             <button className="hud-btn map-btn" onClick={() => setIsMapOpen(true)} disabled={!!activeScene}>
                🗺️ Карта
             </button>

             <button className="hud-btn" onClick={advanceTime} disabled={!!activeScene}>
                ⏳ Ждать
             </button>
          </div>

          {/* --- ВЫВОДИМ СЦЕНУ ТОЛЬКО ЕСЛИ ОНА ЕСТЬ --- */}
          {activeScene ? (
              <>
                  <Character spritePath={activeScene.dialogues[currentDialogIndex].sprite} />
                  <DialogBox
                      characterName={activeScene.dialogues[currentDialogIndex].name}
                      text={activeScene.dialogues[currentDialogIndex].text}
                      // Передаем выборы и функцию:
                      choices={activeScene.dialogues[currentDialogIndex].choices}
                      onNext={handleNextLine}
                      onChoice={handleChoice}
                  />
              </>
          ) : (
              /* --- ЕСЛИ СЦЕНЫ НЕТ, ПОКАЗЫВАЕМ ПОДСКАЗКУ --- */
              <div style={{
                  position: 'absolute', bottom: '40px', width: '100%',
                  textAlign: 'center', color: 'rgba(255,255,255,0.6)',
                  textShadow: '1px 1px 2px black', fontSize: '1.2rem',
                  pointerEvents: 'none'
              }}>
                  Здесь сейчас тихо... Используйте карту, чтобы сменить локацию, или подождите.
              </div>
          )}

        </div>
      )}

      {/* Заглушки для остальных экранов */}
      {currentScreen === 'load' && <div className="placeholder-screen"><h2>Загрузка...</h2><button onClick={() => setCurrentScreen('menu')}>Назад</button></div>}
      {currentScreen === 'settings' && <div className="placeholder-screen"><h2>Настройки</h2><button onClick={() => setCurrentScreen('menu')}>Назад</button></div>}
      {currentScreen === 'gallery' && <div className="placeholder-screen"><h2>Галерея</h2><button onClick={() => setCurrentScreen('menu')}>Назад</button></div>}
    </div>
  );
}

export default App;