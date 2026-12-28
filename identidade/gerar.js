// Gera as artes do canal. Uso: FONTS=<pasta node_modules/@fontsource> node gerar.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = process.env.FONTS;
const font = (fam, file, w) => `@font-face{font-family:'${fam}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(F, file)).toString('base64')})}`;
const css = font('T', 'archivo-black/files/archivo-black-latin-400-normal.woff2', 400)
  + font('I', 'inter/files/inter-latin-600-normal.woff2', 600)
  + `*{margin:0;padding:0;box-sizing:border-box}body{background:#0E1525;color:#F5F7FA;font-family:I;overflow:hidden}
     h1,h2{font-family:T;font-weight:400;text-transform:uppercase;line-height:1}
     .y{color:#FFD23F}.r{color:#FF4D4D}.abs{position:absolute}`;
// Símbolo: marcador de mapa com alerta
const pin = s => `<svg width="${s}" height="${s}" viewBox="0 0 100 100">
  <path d="M50 4C30 4 15 19 15 38c0 26 35 58 35 58s35-32 35-58C85 19 70 4 50 4z" fill="#FFD23F"/>
  <rect x="44" y="18" width="12" height="28" rx="6" fill="#0E1525"/><circle cx="50" cy="59" r="7" fill="#0E1525"/></svg>`;
const tag = t => `<span style="background:#FF4D4D;padding:.25em .6em;font-family:T;text-transform:uppercase;display:inline-block">${t}</span>`;
const center = 'display:flex;align-items:center;justify-content:center;';

const artes = {
  'perfil': [1080, 1080, `<div style="${center}height:100%">${pin(720)}</div>`],
  // Área segura do YouTube: 1546x423 no centro
  'banner-youtube': [2560, 1440, `<div style="${center}height:100%;gap:50px">${pin(300)}
    <div><h1 style="font-size:130px">Golpe<br><span class="y">Mapeado</span></h1>
    <p style="font-size:42px;margin-top:22px">Entenda o golpe antes que ele chegue em você</p></div></div>`],
  'miniatura-youtube': [1280, 720, `<div class="abs" style="left:64px;top:56px;font-size:40px">${tag('Alerta')}</div>
    <h1 class="abs" style="left:64px;top:170px;font-size:130px">Esse boleto<br>é <span class="r">falso</span></h1>
    <p class="abs y" style="left:64px;top:480px;font-size:52px">e você pagaria</p>
    <div class="abs" style="right:60px;bottom:48px">${pin(170)}</div>`],
  'capa-vertical': [1080, 1920, `<div style="${center}height:100%;flex-direction:column;text-align:center;gap:60px">
    <div style="font-size:52px">${tag('Golpe do')}</div>
    <h1 style="font-size:190px">Falso<br><span class="y">boleto</span></h1>${pin(230)}
    <p style="font-family:T;font-size:40px">GOLPE <span class="y">MAPEADO</span></p></div>`],
  'carrossel-capa': [1080, 1350, `<div style="padding:90px">${pin(150)}
    <h1 style="font-size:124px;margin-top:100px"><span class="y">5 sinais</span><br>de uma<br>ligação<br>falsa</h1>
    <p style="font-size:44px;margin-top:80px">Arraste para o lado →</p></div>`],
  'guia-de-marca': [1600, 900, `<div style="padding:80px"><div style="display:flex;gap:30px;align-items:center">${pin(130)}
    <h2 style="font-size:72px">Golpe <span class="y">Mapeado</span></h2></div>
    <div style="display:flex;gap:28px;margin-top:80px">${[['#0E1525','Fundo'],['#FFD23F','Destaque'],['#FF4D4D','Alerta'],['#F5F7FA','Texto']].map(([c,n]) =>
      `<div style="width:330px"><div style="height:220px;background:${c};border:3px solid #3A4560;border-radius:18px"></div><p style="font-size:30px;margin-top:18px">${n}<br>${c}</p></div>`).join('')}</div>
    <h2 style="font-size:56px;margin-top:80px">Títulos: Archivo Black</h2>
    <p style="font-size:38px;margin-top:20px">Textos e legendas: Inter SemiBold</p></div>`],
};

(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  for (const [nome, [w, h, html]] of Object.entries(artes)) {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<style>${css}</style><body style="width:${w}px;height:${h}px;position:relative">${html}</body>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, nome + '.png') });
  }
  await b.close();
})();
