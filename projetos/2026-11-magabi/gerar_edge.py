import json, asyncio, os, subprocess, sys
import edge_tts
V = sys.argv[1]; RATE = sys.argv[2] if len(sys.argv) > 2 else "+0%"
R = json.load(open('roteiro_frases.json', encoding='utf-8'))
out = f'audio/edge_{V}'; os.makedirs(out, exist_ok=True)
async def main():
    for i, t in R.items():
        if len(sys.argv) > 3 and i not in sys.argv[3:]: continue
        t = t.replace('Maga-bí', 'Magabí').replace('Topcard', 'Tópi Cárdi')
        await edge_tts.Communicate(t, f'pt-BR-{V}Neural', rate=RATE).save(f'{out}/{i}.mp3')
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'{out}/{i}.mp3','-ar','44100','-ac','1',f'{out}/{i}.wav'],check=True)
        print(i, flush=True)
asyncio.run(main())
