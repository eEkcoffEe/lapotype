# lapotype

Десктопный кот-компаньон (Electron + Three.js), который следит за мышью по всему экрану и реагирует на клавиатуру.

## Требования

- Node.js 18+ и npm
- Windows / macOS / Linux

## Установка

```sh
npm install
```

При первом запуске Electron докачает свой бинарник (нужен интернет).

## Запуск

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

## Управление

- Кот появляется в левом нижнем углу и следит за курсором по всему экрану.
- Кнопка ⚙ — настройки (угол экрана, окрас).
- Кнопка ✕ — закрыть.