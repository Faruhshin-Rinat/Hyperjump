// ─── Единое место для настройки баланса Hyperjump ──────────────────────
// Меняй игровые числа только здесь: они используются и сценой, и конфигом.
// Цвета и оформление HUD живут отдельно — это не баланс.

// Размер игрового поля.
export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 640;

// Корабль и его физика.
export const PLAYER_RADIUS = 12;          // радиус коллизии корабля (круг-круг)
export const TURN_SPEED = 3.2;            // скорость поворота, рад/с
export const CHARGING_TURN_FACTOR = 0.5;  // при зарядке поворот замедляется на 50%
export const THRUST = 420;                // ускорение от импульса, px/с²
export const MAX_SPEED = 460;             // предел скорости, чтобы корабль был управляемым

// Гипердвигатель (зарядка).
export const CHARGE_RATE = 1 / 9;         // зарядка: 0→100% примерно за 9 секунд
export const CHARGE_DRAIN = 1 / 2.5;      // разряд: 100%→0 примерно за 2.5 секунды
export const CENTER_CHARGE_RADIUS = 100;  // внутри этого радиуса зарядка максимально быстрая
export const EDGE_CHARGE_RADIUS = 400;    // на этом радиусе и дальше зарядка медленная
export const EDGE_CHARGE_PENALTY = 0.5;   // множитель зарядки на краю (1.0 → 0.5)

// Вторая фаза: запускается по прогрессу зарядки, ровно один раз за попытку.
export const PHASE_2_TRIGGER = 0.5;         // доля зарядки, при которой начинается фаза 2
export const PHASE_2_SPEED_MULTIPLIER = 1.7; // астероиды в фазе 2 быстрее в 1.7 раза
export const PHASE_2_SPAWN_MULTIPLIER = 0.45; // интервал появления короче → астероидов чаще
export const PHASE_2_BANNER_TIME = 1.4;     // секунды, сколько висит надпись «ФАЗА 2»

// Астероиды.
export const ASTEROID_MIN_RADIUS = 15;
export const ASTEROID_MAX_RADIUS = 40;
export const ASTEROID_MIN_SPEED = 60;       // px/с — это 1 px/кадр при 60 fps
export const ASTEROID_MAX_SPEED = 180;      // px/с — это 3 px/кадр при 60 fps
export const ASTEROID_START_COUNT = 5;
export const ASTEROID_MAX_COUNT = 15;
export const ASTEROID_COUNT_RAMP = 15;      // каждые N секунд добавляется ещё один астероид
export const ASTEROID_SPEED_RAMP = 90;      // за это время базовая скорость астероидов удваивается
export const ASTEROID_SPEED_CAP = 2.5;      // предел роста скорости астероидов
export const ASTEROID_SPAWN_MIN = 0.3;      // минимальная пауза между спавнами, с
export const ASTEROID_SPAWN_MAX = 0.8;      // максимальная пауза между спавнами, с

// HUD.
export const CHARGE_BAR_WIDTH = 300;
export const CHARGE_BAR_HEIGHT = 20;
export const HUD_Y = 34;

// Фон.
export const STAR_COUNT = 80;
