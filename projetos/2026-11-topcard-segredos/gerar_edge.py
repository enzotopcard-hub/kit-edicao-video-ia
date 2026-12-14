import json, asyncio, subprocess, os, edge_tts
R = json.load(open('roteiro_frases.json', encoding='utf-8'))
async def main():
    for i, t in R.items():
        t = t.replace('tíquete', 'ticket')
        mp3 = f'audio/frases/{i}.mp3'
        if os.path.exists(f'audio/frases/{i}.wav'): continue
        for k in range(6):
            try:
                await edge_tts.Communicate(t, 'pt-BR-AntonioNeural', rate='+4%').save(mp3); break
            except Exception as e:
                print(i, 'tentando de novo', type(e).__name__, flush=True); await asyncio.sleep(3 + 3 * k)
        else:
            raise SystemExit('falhou ' + i)
        # tira o silencio das pontas e normaliza
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-af',
            'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.08',
            '-ar', '48000', '-ac', '1', f'audio/frases/{i}.wav'], check=True)
        os.remove(mp3)
        print(i, 'ok', flush=True)
asyncio.run(main())
