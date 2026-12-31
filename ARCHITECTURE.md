# Архитектура Hyperjump

```mermaid
flowchart LR
    Input["Input"] --> Player["Player"]

    Settings["Settings"] --> Config["Config"]
    Config --> GameScene["GameScene"]
    Settings --> GameScene

    GameScene --> GameState["GameState"]
    GameScene --> Phase["Phase"]
    GameScene --> Asteroids["Asteroids / Spawner"]
    GameScene --> UI["UI"]
```

- **Input** — обработка клавиш управления.
- **Player** — корабль игрока и его движение.
- **GameScene** — основная игровая сцена, которая управляет игровым процессом.
- **GameState** — состояние игры: меню, игра, пауза, победа или поражение.
- **Phase** — текущая фаза сложности: первая или вторая.
- **Asteroids / Spawner** — создание, движение астероидов и проверка столкновений.
- **UI** — меню, индикатор зарядки, таймер, сообщения и экран паузы/результата.
- **Config** — конфигурация Phaser и подключение GameScene.
- **Settings** — общие числовые настройки игры.