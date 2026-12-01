import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
const [mode='frames', fps=30, dur=19.5] = process.argv.slice(2);
const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1920,height:1080}});
await pg.goto(new URL('./index.html', import.meta.url).href); await pg.evaluate(()=>document.fonts.ready); await pg.waitForTimeout(500);
if (mode==='stills'){ mkdirSync('stills',{recursive:true});
  for (const t of [1.6,4.4,7.6,10.2,13.8,15.5,18.5]) { await pg.evaluate(t=>render(t),t); await pg.screenshot({path:`stills/${t}.png`}); }
} else { mkdirSync('frames',{recursive:true}); const n=Math.round(dur*fps);
  for (let i=0;i<n;i++){ await pg.evaluate(t=>render(t),i/fps); await pg.screenshot({path:`frames/${String(i).padStart(4,'0')}.png`}); } }
await b.close();
