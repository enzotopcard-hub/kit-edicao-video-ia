# Recanto das Flores

Aplicativo Android de pedidos da floricultura: quadro da semana, preços das flores, histórico e nota impressa por Bluetooth em impressora térmica de 58 mm, com QR Code do Pix no valor da nota.

## Instalar

- Android (8 ou mais novo): abra `/android` no endereço do servidor e baixe o aplicativo. Funciona sem internet; o que for feito sem internet sobe quando ela volta.
- iPhone: abra o endereço do servidor no Safari e use "Adicionar à Tela de Início".

Cada aparelho pede o código de acesso uma vez.

## Servidor

`servidor/servidor.js` (Node e Postgres) entrega a tela, o instalador e a sincronização (`/api/sinc`, `/api/nota`). O `Dockerfile` desta pasta monta tudo. Variáveis: `DATABASE_URL`, `ACESSO` (código de acesso, 8 letras ou mais) e `PORT` (padrão 3000). As tabelas são criadas sozinhas na primeira vez, com as flores de `assets/inicio.json`. Teste de vida: `/saude`.

## Como é feito

- `assets/index.html`: a tela inteira do aplicativo.
- `assets/inicio.json`: flores, preços e dados da nota usados só na primeira abertura.
- `java/.../MainActivity.java`: Bluetooth (lista, pareamento e impressão) e arquivos do celular.
- `montar.sh`: monta e assina o APK. Suba o número da versão a cada mudança.

- `iphone/`: versão para iPhone, feita da mesma tela. `python3 iphone/montar.py` gera `saida-iphone/`, que precisa ficar num endereço https. Funciona sem internet depois da primeira abertura pelo ícone. No ícone da Tela de Início, Imprimir abre o Bluefy (`bluefy://open?url=`) já com a nota, e ele fala com a impressora por Bluetooth de baixa energia. A outra opção é mandar a nota como imagem para o app da impressora.

Os pedidos ficam em cada aparelho e no banco. Se dois aparelhos mudarem a mesma coisa, vale a alteração mais nova. A impressora escolhida é de cada aparelho.

A chave de assinatura não fica aqui: está com o dono. Sem ela, o celular não aceita atualizar o aplicativo por cima.

Fontes Archivo e Alfa Slab One, licença OFL 1.1. QR Code do Pix com qrcode-generator, licença MIT.
