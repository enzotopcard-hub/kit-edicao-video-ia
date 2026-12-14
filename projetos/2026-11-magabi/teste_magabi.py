import subprocess
V = {"a": "E se a Magabí pudesse transformar clientes?", "b": "E se a Maga-bí pudesse transformar clientes?",
     "c": "E se a Ma-ga-bí pudesse transformar clientes?", "d": "E se a Magabiii pudesse transformar clientes?"}
for k, t in V.items():
    r = subprocess.run(['curl','-s','-m','600','-X','POST','http://127.0.0.1:3900/generate','-F',f'text={t}','-F','language=pt-BR',
        '-F','profile_id=10feebd4','-F','speed=0.95','-F','seed=42','-F','num_step=8','-o',f'audio/teste_magabi/{k}.wav','-w','%{http_code}'],capture_output=True,text=True)
    print(k, r.stdout, flush=True)
