# lapotype

Десктопный кот-компаньон (Electron + Three.js). Сидит в углу экрана, следит за мышью по всему экрану, реагирует на клавиатуру. Все настройки — в меню трея.

## Быстрый старт (пользователю)

### Запуск готовой сборки

1. Скачайте последний `lapotype.exe` из [GitHub Releases](https://github.com/eEkcoffEe/lapotype/releases).
2. Дважды кликните по `lapotype.exe` — это **portable**, установка не нужна.
3. Кот появится в левом нижнем углу экрана.
4. Если появится окно брандмауэра/антивируса (файл не подписан) — разрешите.

Не требуется: Node.js, Python, Visual Studio, установка.

## Разработка (из исходников)

### Требования

- Node.js 18+ и npm
- Windows / macOS / Linux
- Python 3 с `setuptools` (для пересборки нативного модуля `uiohook-napi`):
  ```bat
  pip install setuptools
  ```
- Visual Studio Build Tools (C++), если нативный модуль не соберётся из prebuilt.

### Установка

```sh
npm install
```

При первом запуске Electron докачает свой бинарник (нужен интернет).

### Запуск

```sh
npm start
```

### Важно для Windows

Если в окружении задана переменная `ELECTRON_RUN_AS_NODE=1`, Electron запустится как обычный Node.js и окно не появится (ошибка `Cannot read properties of undefined (reading 'whenReady')`). Сбросьте её перед запуском:

PowerShell:

```powershell
$env:ELECTRON_RUN_AS_NODE=$null; npm start
```

CMD:

```bat
set ELECTRON_RUN_AS_NODE=
npm start
```

## Сборка новой версии .exe

```bat
npm install
npm run dist
```

Готовый portable-файл `lapotype.exe` и вся папка `out/win-unpacked/` (все dll, pak, asar — нужны для работы) появятся в папке `out/`.

Папка `out/` не хранится в репозитории (в `.gitignore`). Скачивайте собранные версии из [GitHub Releases](https://github.com/eEkcoffEe/lapotype/releases).

### Что коммитить после сборки

Ничего из `out/` — папка в `.gitignore`. Собранный билд распространяйте через GitHub Releases.

## Управление

- Кот появляется в левом нижнем углу и следит за курсором по всему экрану.
- Нажатия клавиш клавиатуры и ЛКМ/ПКМ подсвечиваются; цвет подсветки нажатых кнопок мыши совпадает с выбранным цветом `Key glow`.
- **Трей** (иконка у часов): ЛКМ — открыть меню у курсора.
  - **Show cat** — показать или скрыть кота.
  - **Cat coat** — выбрать один из 16 окрасов.
  - **Eye color** — выбрать цвет глаз: Default, Blue, Green или White.
  - **Keyboard color** — выбрать цвет клавиатуры: Default, Gray или Dark blue.
  - **Key glow** — выбрать цвет подсветки нажатых клавиш и кнопок мыши: Default, Blue, Green или Gray.
  - **Position** — выбрать угол экрана.
  - **Hidden mode** — скрыть всплывающие буквы и подписи клавиш.
  - **Exit** — закрыть приложение.
- Выбранные настройки сохраняются в `settings.json` в папке userData и переживают перезапуск.
- Клик по голове кота (включая уши) — текущая реакция кота. Тело, лапы, хвост и прозрачная область пропускают клики к элементам под котом.

## Структура

- `main.js` — окно, трей, глобальный ввод (uiohook), настройки.
- `preload.js` — мост main↔renderer.
- `desktop.js` — логика сцены и ввода.
- `cat.js` — 3D-модель кота (сторонняя, обфусцированная).
- `assets/` — Three.js, стили, иконки.
- `website/` — статический промо-сайт; GitHub Actions публикует его через GitHub Pages при push в `main` или `feat/website`.
- `out/` — собранное portable-приложение (в `.gitignore`, не в репозитории).

Для первой публикации выберите **GitHub Actions** в `Settings → Pages → Build and deployment → Source`.
