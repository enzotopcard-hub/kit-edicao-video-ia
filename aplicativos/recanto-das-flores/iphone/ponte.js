/* Ponte para iPhone (e qualquer navegador): faz o papel do MainActivity.java.
   Impressão: Bluetooth direto onde o navegador deixa (app Bluefy no iPhone, Chrome no computador/Android).
   No ícone da Tela de Início não há Bluetooth: "Imprimir" abre o Bluefy em /?nota#n=<nota>, que só mostra e imprime
   aquela nota. O que vem depois do # não sai do aparelho. Os pedidos ficam guardados só no ícone. */
(() => {
  const K = 'recanto:', U = n => '0000' + n + '-0000-1000-8000-00805f9b34fb';
  const SERVICOS = [U('18f0'), '49535343-fe7d-4ae5-8fa9-9fafd205e455', 'e7810a71-73ae-499d-8c15-faa9aef0c3f2', U('ff00'), U('ffe0'), U('fff0'), U('ae30'), U('fee7')];
  const temBle = !!navigator.bluetooth?.requestDevice;
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const instalado = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const id = i => document.getElementById(i), manda = o => self.bt(o);
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  let aparelho = null, canal = null, tela = null, recebida = null;

  // nota que veio do ícone da Tela de Início
  const empacota = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const desempacota = t => { try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))); } catch { return null; } };
  const modoNota = new URLSearchParams(location.search).has('nota');
  const recebe = () => { const o = modoNota && location.hash.startsWith('#n=') ? desempacota(location.hash.slice(3)) : null; recebida = o?.p && Array.isArray(o.p.itens) && o.c ? o : null; };
  const guarda = (k, v) => { try { localStorage.setItem(K + k, v); return true; } catch { return false; } };
  const guardado = k => { try { return localStorage.getItem(K + k) || ''; } catch { return ''; } };
  recebe();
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
    semSinc: modoNota,
    ler: c => {
      if (!modoNota) return guardado(c);
      if (c === 'config') return JSON.stringify({ geral: { ...recebida?.c, impressora: JSON.parse(guardado('impressora-nota') || 'null') || { nome: 'impressora', end: '?' } } });
      return c === 'pedidos' && recebida ? JSON.stringify({ nota: { ...recebida.p, id: 'nota', status: 'entregue' } }) : c === 'pedidos' || c === 'flores' ? '{}' : '';
    },
    // mostrando uma nota recebida, só a impressora é guardada: os pedidos deste navegador não são tocados
    gravar: (c, j) => !modoNota ? guarda(c, j) : c === 'config' ? guarda('impressora-nota', JSON.stringify(JSON.parse(j).geral?.impressora || null)) : true,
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
        if (modoNota) {
          guarda('impressora-nota', JSON.stringify({ nome: aparelho.name || 'impressora', end: aparelho.id }));
          guarda('nota-feita', String(recebida?.i));
          id('nt-s').textContent = 'Nota enviada para a impressora. Pode voltar para o Recanto.';
        }
      } catch (x) {
        canal = null;
        const nome = aparelho?.name || 'A impressora';
        if (!some(x)) aparelho = x?.semCanal ? null : aparelho;
        manda({ t: 'falhou', m: some(x) && !aparelho ? 'Nenhuma impressora foi escolhida.' : x?.semCanal ? nome + ' não aceita impressão por aqui. Se aparecer outro nome parecido na lista, tente nele.' : 'Não consegui falar com a impressora.' });
      }
    },
    abreLink: u => { location.href = u; },
    peloBluefy(p, c, estado) {
      const { loja, contato, end1, end2, papel, vias, pixTipo, pixChave, pixNome, pixCidade } = c;
      estado('Abrindo o Bluefy… Se não abrir, toque em Imprimir.');
      this.abreLink('bluefy://open?url=' + encodeURIComponent(location.origin + '/?nota#n=' + empacota({ i: Date.now(), p, c: { loja, contato, end1, end2, papel, vias, pixTipo, pixChave, pixNome, pixCidade } })));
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
        : `<h3>Imprimir pelo Bluetooth</h3><p>O iPhone só deixa falar com a impressora por outro app, o Bluefy, que é grátis. Você toca em Imprimir aqui e ele abre com a nota pronta.</p><ol><li><a href="https://apps.apple.com/app/id1492822055" target="_blank" rel="noopener">Instale o Bluefy</a> e permita o Bluetooth.</li><li>Volte aqui e toque no botão.</li></ol><button class="main" id="w-blu">${comNota ? 'Imprimir pelo Bluefy' : 'Usar o Bluefy'}</button><p>Não precisa parear nos Ajustes do iPhone. Se lá disser que não é compatível, pode ignorar.</p>`;
      m.innerHTML = `<header><h2 id="im-t">Impressora</h2><button data-a="fechaim">Fechar</button></header><div class="mid"><div style="display:grid;gap:14px">${msg ? `<p class="err" role="alert">${esc(msg.split(' Veja se')[0])}</p>` : ''}${atual ? `<p>Usando agora: <b>${esc(atual.nome)}</b></p>` : ''}${bl}
<h3 style="margin-top:14px">Pelo app da impressora</h3><p>A nota sai como imagem, na largura do papel, e você manda para o app que veio com a impressora.</p><button id="w-img">${comNota ? 'Enviar nota como imagem' : 'Usar como imagem'}</button></div></div><footer><p id="im-s" role="status"></p></footer>`;
      if (!m.open) m.showModal();
      const st = t => { const x = id('im-s'); if (x) x.textContent = t; };
      if (id('w-ble')) id('w-ble').onclick = async () => {
        try { const a = await escolheAparelho(); manda({ t: 'escolhida', nome: a.name || 'Impressora', end: a.id }); }
        catch (x) { st(some(x) ? 'Nenhuma impressora escolhida.' : 'Não consegui usar o Bluetooth. Veja se ele está ligado e permitido.'); }
      };
      if (id('w-blu')) id('w-blu').onclick = () => manda({ t: 'escolhida', nome: 'Bluefy', end: 'bluefy' });
      id('w-img').onclick = () => manda({ t: 'escolhida', nome: 'Como imagem', end: 'imagem' });
    },
    async mostraNota() {
      document.body.classList.add('so-nota');
      if (!recebida) { document.body.innerHTML = '<p style="padding:24px;align-self:center">A nota não chegou até aqui. Volte para o Recanto e toque em Imprimir de novo.</p>'; return; }
      await tela.verNota('nota');
      if (!temBle) { id('nt-s').textContent = 'Abra pelo Bluefy para imprimir.'; return; }
      // impressora já liberada neste navegador: imprime sem precisar tocar, uma vez só por nota
      let pode = !!canal && !!aparelho?.gatt.connected;
      if (!pode) try { const im = JSON.parse(guardado('impressora-nota') || 'null'); pode = !!im && ((await navigator.bluetooth.getDevices?.()) || []).some(x => x.id === im.end); } catch { /* segue pelo botão */ }
      if (pode && guardado('nota-feita') !== String(recebida.i)) tela.imprime();
      else id('nt-s').textContent = guardado('nota-feita') === String(recebida.i) ? 'Esta nota já foi enviada.' : 'Ligue a impressora e toque em Imprimir.';
    },
    pronto(t) {
      if (t) { if (!tela && modoNota) addEventListener('hashchange', () => { recebe(); if (recebida) tela.abrir(); }); tela = t; }
      navigator.storage?.persist?.().catch(() => {});
      if (navigator.serviceWorker) navigator.serviceWorker.register('/sw.js').catch(() => {});
      else fetch(location.pathname + location.search, { cache: 'reload' }).catch(() => {});   // sem service worker (Bluefy), a cópia fica no cache do navegador
      if (modoNota) { this.mostraNota(); return; }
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
