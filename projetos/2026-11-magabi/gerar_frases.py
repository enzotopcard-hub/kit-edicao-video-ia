import json, sys, os, subprocess, time, urllib.request

R = json.load(open('roteiro_frases.json', encoding='utf-8'))
ids = sys.argv[1:] or list(R)
EXE = os.path.expandvars(r'%LOCALAPPDATA%\Programs\VoiceStudio\VoiceStudio.exe')
URL = 'http://127.0.0.1:3900'


def up():
    try:
        return b'"ok"' in urllib.request.urlopen(URL + '/health', timeout=5).read()
    except Exception:
        return False


def ensure_up():
    if up():
        return
    print('servidor fora do ar, reabrindo o VoiceStudio', flush=True)
    subprocess.run(['taskkill', '/IM', 'VoiceStudio.exe', '/F'], capture_output=True)
    time.sleep(3)
    subprocess.Popen([EXE])
    for _ in range(60):
        time.sleep(5)
        if up():
            break
    time.sleep(5)
    body = json.dumps({'tier': 'fast', 'family': 'tts'}).encode()
    try:
        rq = urllib.request.Request(URL + '/api/settings/performance-profile', data=body, method='PUT',
                                    headers={'Content-Type': 'application/json'})
        urllib.request.urlopen(rq, timeout=60).read()
    except Exception as e:
        print('perfil fast nao aplicado:', e, flush=True)


for i in ids:
    out = f'audio/frases/{i}.wav'
    if os.path.exists(out) and not os.environ.get('FORCE'):
        continue
    for tent in range(1, 6):
        ensure_up()
        t = time.time()
        r = subprocess.run(['curl', '-s', '-m', '900', '-X', 'POST', URL + '/generate',
                            '-F', f'text={R[i]}', '-F', 'language=pt-BR', '-F', 'profile_id=10feebd4',
                            '-F', 'speed=0.95', '-F', 'seed=42', '-F', 'num_step='+os.environ.get('NUM','16'),
                            '-o', out + '.tmp', '-w', '%{http_code}'], capture_output=True, text=True)
        ok = r.stdout.strip() == '200' and os.path.exists(out + '.tmp') and os.path.getsize(out + '.tmp') > 20000
        print(i, 'tentativa', tent, r.stdout, round(time.time() - t), 'ok' if ok else 'FALHOU', flush=True)
        if ok:
            os.replace(out + '.tmp', out)
            break
        if os.path.exists(out + '.tmp'):
            os.remove(out + '.tmp')
        time.sleep(5)
print('FIM', flush=True)
