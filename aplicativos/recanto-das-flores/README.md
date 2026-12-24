# Recanto das Flores

Aplicativo Android de pedidos da floricultura: quadro da semana, preços das flores, histórico e nota impressa por Bluetooth em impressora térmica de 58 mm, com QR Code do Pix no valor da nota.

## Instalar

Baixe `recanto-das-flores.apk` (nesta pasta) no celular (Android 8 ou mais novo) e toque nele. O Android pede para permitir a instalação de apps dessa fonte.

## Como é feito

- `assets/index.html`: a tela inteira do aplicativo.
- `assets/inicio.json`: flores, preços e dados da nota usados só na primeira abertura.
- `java/.../MainActivity.java`: Bluetooth (lista, pareamento e impressão) e arquivos do celular.
- `montar.sh`: monta e assina o APK. Suba o número da versão a cada mudança.

- `iphone/`: versão para iPhone, feita da mesma tela. `python3 iphone/montar.py` gera `saida-iphone/`, que precisa ficar num endereço https. Funciona sem internet depois da primeira abertura pelo ícone. No ícone da Tela de Início, Imprimir abre o Bluefy (`bluefy://open?url=`) já com a nota, e ele fala com a impressora por Bluetooth de baixa energia. A outra opção é mandar a nota como imagem para o app da impressora.

Os pedidos ficam só no celular. Em Ajustes dá para salvar uma cópia.

A chave de assinatura não fica aqui: está com o dono. Sem ela, o celular não aceita atualizar o aplicativo por cima.

Fontes Archivo e Alfa Slab One, licença OFL 1.1. QR Code do Pix com qrcode-generator, licença MIT.
