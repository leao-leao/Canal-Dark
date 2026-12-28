"""Gera a narração (Kokoro, voz pt-BR) e os tempos de cada frase.
Uso: python3 narrar.py <pasta com kokoro-v1.0.onnx e voices-v1.0.bin>"""
import json, re, sys, pathlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

aqui = pathlib.Path(__file__).parent
m = pathlib.Path(sys.argv[1])
k = Kokoro(str(m / 'kokoro-v1.0.onnx'), str(m / 'voices-v1.0.bin'))

# as frases são lidas do próprio gerar.js, na mesma ordem
js = (aqui / 'gerar.js').read_text()
bloco = js[js.index('const cenas = ['):js.index('let t = 0')]
falas = [f for grupo in re.findall(r", \['([^\]]*?)'\]\],", bloco) for f in grupo.split("', '")]
assert len(falas) == 32, len(falas)

# uma síntese por frase completa (entonação natural); o tempo é dividido pelas linhas da legenda
partes, tempos, frase, t = [], [], [], 0.0
for i, f in enumerate(falas):
    frase.append(f)
    if f[-1] not in '.?!' and i < len(falas) - 1:
        continue
    som, sr = k.create(' '.join(frase), voice='pm_santa', speed=0.95, lang='pt-br')
    som = np.concatenate([som, np.zeros(int(sr * 0.3), dtype=som.dtype)])
    dur, total = len(som) / sr, sum(map(len, frase))
    for linha in frase:
        d = dur * len(linha) / total
        tempos.append([t, t + d, linha]); t += d
    partes.append(som); frase = []
sf.write(aqui / 'narracao.wav', np.concatenate(partes), sr)
(aqui / 'tempos.json').write_text(json.dumps(tempos, ensure_ascii=False))
print(len(tempos), 'linhas,', round(t, 1), 's')
