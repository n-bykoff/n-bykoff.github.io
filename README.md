# n-bykoff.github.io

Статический двуязычный (RU / EN) сайт-резюме Никиты Быкова со статическим пререндерингом HTML, OpenGraph-карточкой и печатью в A4 PDF.

## Локальный просмотр

```bash
python3 -m http.server 8090 --bind 127.0.0.1
```

Открыть в браузере: `http://127.0.0.1:8090/` (RU) или `http://127.0.0.1:8090/en/` (EN).

## Где править тексты и как пересобирать

Весь контент находится в файле [`content.js`](./content.js) в объекте `window.RESUME_CONTENT` (разделы `ru` и `en`).
После правки `content.js` перегенерировать статические страницы `index.html` и `en/index.html`:

```bash
node build.mjs
```

Это гарантирует, что полный текст резюме отдаётся в исходном HTML без JavaScript (для ATS, LLM-парсеров и превью в мессенджерах).

## Публикация на GitHub Pages

Репозиторий: `n-bykoff/n-bykoff.github.io` (публичный, ветка `main`).

```bash
node build.mjs
git add .
git commit -m "Update resume"
git push origin main
```

После пуша сайт обновляется по адресу `https://n-bykoff.github.io/` и `https://n-bykoff.github.io/en/`.
