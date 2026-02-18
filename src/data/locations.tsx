// src/data/locations.ts

export type LocationId = string;

export interface GameLocation {
    id: LocationId;
    name: string;
    background: string; // Путь к картинке
    type: 'Дом' | 'Школа' | 'Интернет-кафе' | 'Кибер арена' | 'Торговый центр' | 'Улица';
}

export const LOCATIONS: Record<LocationId, GameLocation> = {
    // --- ДОМ ---
    'home_hero': { id: 'home_hero', name: 'Моя комната', type: 'Дом', background: '/bg/home/hero_room.jpg' },
    'home_kitchen': { id: 'home_kitchen', name: 'Кухня', type: 'Дом', background: '/bg/home/kitchen.jpg' },
    'home_sister': { id: 'home_sister', name: 'Комната сестры', type: 'Дом', background: '/bg/home/sister_room.jpg' },
    'home_living': { id: 'home_living', name: 'Гостиная', type: 'Дом', background: '/bg/home/living_room.jpg' },
    'home_mom': { id: 'home_mom', name: 'Комната матери', type: 'Дом', background: '/bg/home/mom_room.jpg' },

    // --- ИНТЕРНЕТ КАФЕ ---
    'cafe_entrance': { id: 'cafe_entrance', name: 'Вход в кафе', type: 'Интернет-кафе', background: '/bg/cafe/entrance.jpg' },
    'cafe_utility': { id: 'cafe_utility', name: 'Подсобка', type: 'Интернет-кафе', background: '/bg/cafe/utility.jpg' },
    'cafe_hall': { id: 'cafe_hall', name: 'Игровой зал', type: 'Интернет-кафе', background: '/bg/cafe/hall.jpg' },
    'cafe_boss': { id: 'cafe_boss', name: 'Кабинет начальника', type: 'Интернет-кафе', background: '/bg/cafe/boss.jpg' },

    // --- ШКОЛА ---
    'school_entrance': { id: 'school_entrance', name: 'Вход в школу', type: 'Школа', background: '/bg/school/entrance.jpg' },
    'school_corridor': { id: 'school_corridor', name: 'Коридор', type: 'Школа', background: '/bg/school/corridor.jpg' },
    'school_class': { id: 'school_class', name: 'Класс', type: 'Школа', background: '/bg/school/class.jpg' },

    // --- КИБЕР АРЕНА ---
    'arena_entrance': { id: 'arena_entrance', name: 'Вход на Арену', type: 'Кибер арена', background: '/bg/arena/entrance.jpg' },
    'arena_reg': { id: 'arena_reg', name: 'Регистратура', type: 'Кибер арена', background: '/bg/arena/reception.jpg' },
    'arena_train': { id: 'arena_train', name: 'Тренировочный зал', type: 'Кибер арена', background: '/bg/arena/training.jpg' },
    'arena_main': { id: 'arena_main', name: 'Главная Арена', type: 'Кибер арена', background: '/bg/arena/main.jpg' },

    // --- ТОРГОВЫЙ ЦЕНТР ---
    'mall_entrance': { id: 'mall_entrance', name: 'Вход в ТЦ', type: 'Торговый центр', background: '/bg/mall/entrance.jpg' },
    'mall_center': { id: 'mall_center', name: 'Центральный зал', type: 'Торговый центр', background: '/bg/mall/center.jpg' },
    'mall_clothes': { id: 'mall_clothes', name: 'Магазин одежды', type: 'Торговый центр', background: '/bg/mall/clothes.jpg' },
    'mall_tech': { id: 'mall_tech', name: 'Магазин техники', type: 'Торговый центр', background: '/bg/mall/tech.jpg' },

    // --- УЛИЦА ---
    'city_center': { id: 'city_center', name: 'Центр города', type: 'Улица', background: '/bg/city/center.jpg' },
    'city_park': { id: 'city_park', name: 'Парк', type: 'Улица', background: '/bg/city/park.jpg' },
};