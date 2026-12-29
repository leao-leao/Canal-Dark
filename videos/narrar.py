"""Narração (Kokoro, pt-BR, voz pm_santa). Uso: python3 narrar.py <pasta do vídeo> <pasta dos modelos>"""
import json, sys, pathlib, subprocess
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

aqui = pathlib.Path(__file__).parent
pasta, m = aqui / sys.argv[1], pathlib.Path(sys.argv[2])
cenas = json.loads(subprocess.check_output(['node', str(aqui / 'motor.js'), sys.argv[1], '--falas']))
falas = [f for c in cenas for f in c]
k = Kokoro(str(m / 'kokoro-v1.0.onnx'), str(m / 'voices-v1.0.bin'))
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
sf.write(pasta / 'narracao.wav', np.concatenate(partes), sr)
(pasta / 'tempos.json').write_text(json.dumps(tempos, ensure_ascii=False))
print(len(tempos), 'linhas,', round(t, 1), 's')
