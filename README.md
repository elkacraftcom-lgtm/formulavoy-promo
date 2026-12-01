# formulavoy-promo

Промо-ролик для [FormulaVoy.cc](https://formulavoy.cc).

- `source/formulavoy-promo.mp4` — моушн-реклама, 19 сек, 1920×1080, 30 fps
- `install-agentrouter-responses-fix.tar.gz` — архив с `install-agentrouter-responses-fix.js`
- `source/` — исходник ролика: анимация в `index.html`, рендер кадров через Playwright

## Пересобрать ролик

```bash
cd source
npm i playwright && npx playwright install chromium
node render.mjs frames 30 19.5
ffmpeg -framerate 30 -i frames/%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 formulavoy-promo.mp4
```
