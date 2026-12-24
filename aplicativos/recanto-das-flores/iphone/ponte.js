/* Ponte para iPhone (e qualquer navegador): faz o papel do MainActivity.java.
   Impressão: Bluetooth direto onde o navegador deixa (app Bluefy no iPhone, Chrome no computador/Android);
   no Safari, a nota vai como imagem para o app da impressora. Tudo fica guardado no aparelho. */
(() => {
  const K = 'recanto:', U = n => '0000' + n + '-0000-1000-8000-00805f9b34fb';
  const SERVICOS = [U('18f0'), '49535343-fe7d-4ae5-8fa9-9fafd205e455', 'e7810a71-73ae-499d-8c15-faa9aef0c3f2', U('ff00'), U('ffe0'), U('fff0'), U('ae30'), U('fee7')];
  const temBle = !!navigator.bluetooth?.requestDevice;
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const instalado = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const id = i => document.getElementById(i), manda = o => self.bt(o);
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  let aparelho = null, canal = null;
  const some = x => /NotFound|Abort/.test(x?.name || '') || /cancel/i.test(x?.message || '');

  const escolheAparelho = async () => {
    aparelho = await navigator.bluetooth.requestDevice({ acceptAllDevices: true, optionalServices: SERVICOS });
    canal = null;
    aparelho.addEventListener?.('gattserverdisconnected', () => { canal = null; });
    return aparelho;
  };
  const liga = async () => {
    if (canal && aparelho.gatt.connected) return canal;
    const g = await aparelho.gatt.connect();
    let ss = [];
    try { ss = await g.getPrimaryServices(); } catch { /* alguns navegadores só aceitam um por vez */ }
    if (!ss.length) for (const u of SERVICOS) try { ss.push(await g.getPrimaryService(u)); } catch { /* não tem este */ }
    const n = s => { const i = SERVICOS.indexOf(String(s.uuid).toLowerCase()); return i < 0 ? 99 : i; };
    ss.sort((a, b) => n(a) - n(b));
    for (const s of ss) for (const c of await s.getCharacteristics())
      if (c.properties.write || c.properties.writeWithoutResponse) return canal = c;
    throw Object.assign(Error('sem canal'), { semCanal: true });
  };
  const envia = async d => {
    let c = await liga();
    const rapido = c.properties.writeWithoutResponse;
    const poe = p => rapido && c.writeValueWithoutResponse ? c.writeValueWithoutResponse(p) : !rapido && c.writeValueWithResponse ? c.writeValueWithResponse(p) : c.writeValue(p);
    let n = 160;
    for (let i = 0; i < d.length;) {
      try { await poe(d.slice(i, i + n)); } catch (x) {
        if (i || n === 20) throw x;                 // no meio da nota não repete, para não sair cortada
        if (!aparelho.gatt.connected) { canal = null; c = await liga(); }
        n = 20; continue;
      }
      i += n;
      if (rapido) await new Promise(r => setTimeout(r, n > 20 ? 18 : 6));
    }
  };

  self.App = {
    web: true,
    ler: c => { try { return localStorage.getItem(K + c) || ''; } catch { return ''; } },
    gravar: (c, j) => { try { localStorage.setItem(K + c, j); return true; } catch { return false; } },
    inicio: () => id('inicio').textContent,
    procurar() {},
    async imprimir(end, b64) {
      const d = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      try {
        if (!temBle) return manda({ t: 'falhou', m: 'Este navegador não fala com a impressora.' });
        if (!aparelho) { const v = await navigator.bluetooth.getDevices?.().catch(() => []); aparelho = v?.find(x => x.id === end) || null; }
        if (!aparelho) await escolheAparelho();
        await envia(d);
        manda({ t: 'impresso' });
      } catch (x) {
        canal = null;
        const nome = aparelho?.name || 'A impressora';
        if (!some(x)) aparelho = x?.semCanal ? null : aparelho;
        manda({ t: 'falhou', m: some(x) && !aparelho ? 'Nenhuma impressora foi escolhida.' : x?.semCanal ? nome + ' não aceita impressão pelo Bluetooth do iPhone.' : 'Não consegui falar com a impressora.' });
      }
    },
    // usado quando a nota vai como imagem
    async compartilhar(folha, nome, estado) {
      const f = new File([await new Promise(r => folha.toBlob(r, 'image/png'))], nome, { type: 'image/png' });
      try {
        if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); estado('Nota enviada.'); } else baixa(f);
      } catch (x) { estado(x?.name === 'AbortError' ? '' : 'Toque em Imprimir para enviar a nota.'); }
    },
    async salvarCopia(json, nome) {
      const f = new File([json], nome, { type: 'application/json' });
      try { if (iphone && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }); else baixa(f); } catch (x) { if (x?.name !== 'AbortError') baixa(f); }
    },
    abrirCopia() {
      const i = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' });
      i.onchange = async () => i.files[0] && manda({ t: 'copia', m: await i.files[0].text() });
      i.click();
    },
    telaImpressora(msg, atual, comNota) {
      const m = id('im'), bl = temBle
        ? `<p>Ligue a impressora e toque no botão. Vai abrir a lista de aparelhos por perto. Toque no nome dela.</p><button class="main" id="w-ble">Procurar impressora</button>`
        : `<h3>Imprimir direto pelo Bluetooth</h3><p>O Safari não fala com impressoras. O navegador Bluefy, grátis na App Store, fala.</p><ol><li>Instale o “Bluefy”.</li><li>Copie o endereço e abra nele.</li><li>Use os pedidos sempre por lá.</li></ol><button class="main" id="w-cop">Copiar endereço</button>`;
      m.innerHTML = `<header><h2 id="im-t">Impressora</h2><button data-a="fechaim">Fechar</button></header><div class="mid"><div style="display:grid;gap:14px">${msg ? `<p class="err" role="alert">${esc(msg.split(' Veja se')[0])}</p>` : ''}${atual ? `<p>Usando agora: <b>${esc(atual.nome)}</b></p>` : ''}${bl}
<h3 style="margin-top:14px">Pelo app da impressora</h3><p>A nota sai como imagem, na largura do papel, e você manda para o app que veio com a impressora.</p><button id="w-img">${comNota ? 'Enviar nota como imagem' : 'Usar como imagem'}</button></div></div><footer><p id="im-s" role="status"></p></footer>`;
      if (!m.open) m.showModal();
      const st = t => { const x = id('im-s'); if (x) x.textContent = t; };
      if (id('w-ble')) id('w-ble').onclick = async () => {
        try { const a = await escolheAparelho(); manda({ t: 'escolhida', nome: a.name || 'Impressora', end: a.id }); }
        catch (x) { st(some(x) ? 'Nenhuma impressora escolhida.' : 'Não consegui usar o Bluetooth. Veja se ele está ligado e permitido.'); }
      };
      if (id('w-cop')) id('w-cop').onclick = async () => { try { await navigator.clipboard.writeText(location.origin + '/'); st('Endereço copiado. Cole no Bluefy.'); } catch { st(location.origin + '/'); } };
      id('w-img').onclick = () => manda({ t: 'escolhida', nome: 'Como imagem', end: 'imagem' });
    },
    pronto() {
      navigator.storage?.persist?.().catch(() => {});
      if (navigator.serviceWorker) navigator.serviceWorker.register('/sw.js').catch(() => {});
      else fetch('/', { cache: 'reload' }).catch(() => {});   // sem service worker (Bluefy), a cópia fica no cache do navegador
      if (iphone && !instalado && !temBle && !this.ler('dica')) {
        const d = document.createElement('div');
        d.id = 'dica';
        d.innerHTML = '<p><b>Instale no iPhone:</b> toque em Compartilhar e depois em “Adicionar à Tela de Início”. Abra pelo ícone antes de anotar o primeiro pedido.</p><button>Entendi</button>';
        d.lastChild.onclick = () => { this.gravar('dica', '1'); d.remove(); document.body.style.gridTemplateRows = ''; };
        id('main').before(d);
        document.body.style.gridTemplateRows = 'auto auto minmax(0,1fr) auto';
      }
    }
  };
  const baixa = f => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
})();
