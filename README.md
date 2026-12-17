# n-bykoff.github.io

Статический двуязычный (RU / EN) сайт-резюме Никиты Быкова с поддержкой печати и экспорта в PDF.

## Локальный просмотр

```bash
python3 -m http.server 8080
```

Открыть в браузере: `http://localhost:8080/` (RU) или `http://localhost:8080/?lang=en` (EN).

## Где править тексты и цифры

Весь контент находится в файле [`content.js`](./content.js) в объекте `window.RESUME_CONTENT` (разделы `ru` и `en`). Верстка в `index.html` и стили в `styles.css` правятся независимо от текста.

## Публикация на GitHub Pages

Репозиторий должен называться `n-bykoff/n-bykoff.github.io` (публичный, ветка `main`).

```bash
git add .
git commit -m "Initial resume site"
git remote add origin git@github.com:n-bykoff/n-bykoff.github.io.git
git push -u origin main
```

После пуша сайт появится по адресу `https://n-bykoff.github.io/`.
