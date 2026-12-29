// Motor dos vídeos. Uso: FONTS=<node_modules/@fontsource> node motor.js <pasta> [--falas]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { spawn } = require('child_process');
const F = process.env.FONTS, FPS = 30;
const font = (fam, file) => `@font-face{font-family:'${fam}';src:url(data:font/woff2;base64,${fs.readFileSync(path.join(F, file)).toString('base64')})}`;

const DIR = path.resolve(__dirname, process.argv[2]);
const lista = itens => `<div class="lista">${itens.map((t, i) => `<div><b>${i + 1}</b>${t}</div>`).join('')}</div>`;
const titulo = (a, b) => `<h1>${a}<br><span class="y">${b}</span></h1>`;
const cartao = (rotulo, nome, corpo) => `<div class="card"><small>${rotulo}</small><h3>${nome}</h3>${corpo}</div>`;
const cenas = require(path.join(DIR, 'cenas.js'))({ lista, titulo, cartao });
if (process.argv[3] === '--falas') { console.log(JSON.stringify(cenas.map(c => c[1]))); process.exit(0); }

const tj = path.join(DIR, 'tempos.json'), voz = fs.existsSync(tj) ? JSON.parse(fs.readFileSync(tj)) : null;
let t = 0, n = 0; const falas = [], blocos = [];
for (const [visual, linhas] of cenas) {
  const ini = t;
  for (const l of linhas) { const d = voz ? voz[n][1] - voz[n][0] : Math.max(1.6, l.split(' ').length / 2.4 + 0.25); n++; falas.push([t, t + d, l]); t += d; }
  blocos.push([ini, t, visual]);
}
const total = t;

const css = font('T', 'archivo-black/files/archivo-black-latin-400-normal.woff2') + font('I', 'inter/files/inter-latin-600-normal.woff2') + `
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;background:#0E1525;color:#F5F7FA;font-family:I;overflow:hidden;position:relative}
h1,h3,small,.selo,b,#marca{font-family:T;font-weight:400}h1{font-size:96px;text-transform:uppercase;line-height:1.05;text-align:center}.y{color:#FFD23F}
#marca{position:absolute;top:120px;width:100%;text-align:center;font-size:40px}
#cena{position:absolute;top:240px;left:80px;width:920px;height:960px;display:flex;flex-direction:column;justify-content:center;gap:60px}
#fala{position:absolute;top:1250px;left:80px;width:920px;text-align:center;font-size:60px;line-height:1.3}
#barra{position:absolute;top:0;left:0;height:14px;background:#FFD23F}
.card{background:#fff;color:#111;border-radius:32px;padding:60px;font-size:48px;position:relative;line-height:1.7}
.card h3{font-size:64px}.card small{font-size:28px;color:#667}
.selo{position:absolute;right:40px;bottom:20px;transform:rotate(-14deg);border:12px solid #FF4D4D;color:#FF4D4D;font-size:110px;padding:0 30px;background:#fffd}
.troca,.alvo{border:8px solid #FF4D4D;border-radius:18px;padding:16px 24px;margin-top:24px;color:#C81E1E}.troca{font-size:40px}
.lista{display:flex;flex-direction:column;gap:30px}.lista div{background:#1B2540;border-radius:24px;padding:36px;font-size:46px;display:flex;gap:30px;align-items:center}.lista b{color:#FFD23F;font-size:56px}
.grande{font-size:58px;text-align:center;line-height:1.4}`;

const srt = s => { const ms = Math.round(s * 1000), p = (n, w = 2) => String(n).padStart(w, '0'); return `00:${p(Math.floor(ms / 60000))}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };

(async () => {
  fs.writeFileSync(path.join(DIR, 'legendas.srt'), falas.map(([a, b, l], i) => `${i + 1}\n${srt(a)} --> ${srt(b)}\n${l}\n`).join('\n'));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(`<style>${css}</style><body><div id="barra"></div><div id="marca">GOLPE <span class="y">MAPEADO</span></div><div id="cena"></div><div id="fala"></div></body>`);
  await p.evaluate(() => document.fonts.ready);
  const ff = spawn(process.env.FFMPEG || 'ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    ...(voz ? ['-i', path.join(DIR, 'narracao.wav'), '-c:a', 'aac', '-b:a', '160k', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000'] : []),
    '-c:v', 'libx264', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(DIR, path.basename(DIR).slice(3) + '.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = 0; f < Math.ceil(total * FPS); f++) {
    const s = f / FPS;
    const i = blocos.findIndex(([a, z]) => s >= a && s < z + 1e-6), [a, , visual] = blocos[i];
    const fala = (falas.find(([x, y]) => s >= x && s < y) || falas.at(-1))[2];
    await p.evaluate(([i, visual, fala, k, prog]) => {
      const c = document.getElementById('cena');
      if (c.dataset.i !== String(i)) { c.innerHTML = visual; c.dataset.i = i; }
      c.style.opacity = i === 0 ? 1 : k; c.style.transform = `translateY(${(1 - k) * (i === 0 ? 0 : 50)}px)`;
      document.getElementById('fala').textContent = fala;
      document.getElementById('barra').style.width = prog * 100 + '%';
    }, [i, visual, fala, Math.min(1, (s - a) / 0.35), s / total]);
    if (!ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 92 }))) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  console.log('duração', total.toFixed(1));
})();
