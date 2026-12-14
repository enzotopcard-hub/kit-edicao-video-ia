---
tipo: fluxo-whatsapp
nome: "Qualificação do crediário · Material de Construção"
produto: private_label
ramos: ["Material de Construção"]
status: rascunho
base: "formularioMaterialConstrucao (CobrancaManagerBackend/server/formularios-core.js), PRs #172 e #178"
inicio: video_construcao
video_principal: "produtos/private-label-comercial/videos/2026-11-23-material-construcao/Private-Label-material-construcao-whatsapp.mp4"
atualizado_em: 2026-11-23
---

# Qualificação do crediário · Material de Construção

## Público e lista
Lojas e depósitos de material de construção de bairro e de cidades do interior, com Instagram ativo, que já vendem no crediário ou no fiado. Sem home centers nem redes grandes.
Busca: "lojas de material de construção que tem Instagram na cidade de (cidade)/UF".

## Vídeo
| Campo | Valor |
|---|---|
| Arquivo para envio | `videos/2026-11-23-material-construcao/Private-Label-material-construcao-whatsapp.mp4` |
| Link público | `https://n8n-evo-hub-storage.bnsiel.easypanel.host/formularios/videos/cartao-material-construcao.mp4` (enviado em 23/11/2026, SHA-256 confere) |
| Formato | MP4, H.264, 720×1280, 30 fps, 50,9 s, 2,65 MB |
| SHA-256 | `87df740ffd0266460c90864bb8d4db893cc6db27088b306006e767affcb1437a` |

Versão em qualidade máxima, só para arquivo: `Private-Label-material-construcao.mp4` (1080×1920).

## Templates Meta (rodar A e B no mesmo volume)
- Categoria: Marketing · Idioma: pt_BR
- Cabeçalho: imagem (no disparo vai o cartão de cada loja, `imagem_url` do lead)
- Rodapé: Topcard Private Label
- Botão de resposta rápida: "Quero conhecer" (trocado em 23/11/2026; antes eram "Ver como funciona" e "Agora não")
- {{1}}: nome da loja
- Produto no Hub: Private Label · Ramo: Material de Construção
- Enviados à Meta em 23/11/2026 pela WABA 2532520327238528 (Mariana 011 (3), a mesma dos templates de moda e farmácia). Status: em análise. Imagem de exemplo: cartão da Cimento & Cia gerado pela linha.

### Versão A — `pl_construcao_a`
```text
Olá, tudo bem? Aqui é a Mariana, da Topcard. Esse é o cartão da *{{1}}*.

Ele ainda não existe, mas pode estar na carteira dos seus clientes.

Na loja de material de construção, o cliente compra a fundação com você, cota o acabamento em outro lugar e, quando a obra termina, some. E o fiado fica no caderno, sem dia certo para pagar.

Com o cartão próprio da *{{1}}*, o crediário continua sendo seu, com limite que você define, fatura com vencimento e cobrança organizada. Quem tem crédito na sua loja volta em cada etapa da obra e depois, na manutenção, nas ferramentas e nas reformas.

E, principalmente, o pedreiro, o eletricista e o encanador, que decidem onde se compra o material de várias obras, passam a ter limite na sua loja e a comprar sempre com você.

*Posso te mostrar em 1 minuto como funciona?*
```

### Versão B — `pl_construcao_b`
```text
Olá, tudo bem? Aqui é a Mariana, da Topcard. Esse é o cartão da *{{1}}*.

Fiado de material de construção não é fiado de pão: é conta alta, de obra, que às vezes fica meses no caderno.

Com o cartão próprio da *{{1}}*, cada cliente tem limite aprovado, fatura com dia certo e cobrança organizada pela nossa equipe. Nas lojas que usam nosso sistema, a inadimplência média fica abaixo de 3%.

*Posso te mostrar em 1 minuto como funciona?*
```

## Fluxo depois do clique em "Quero conhecer"
Mesmas perguntas do formulário "Qualificação do crediário · Farmácias", falando da loja de material de construção (Enzo, 23/11/2026):

1. Vídeo do ramo: "Ótimo! Veja em 1 minuto como funciona 👇"
2. *1/5* · Sua loja de material de construção vende fiado ou a prazo hoje? (Não → reversão)
3. *2/5* · Quantos clientes compram fiado ou a prazo na sua loja?
4. *3/5* · Quanto a loja vende por mês no fiado ou a prazo?
5. *4/5* · Você tem fiado atrasado para receber?
6. *5/5* · Quem toma as decisões na loja? (Outra pessoa → nome e WhatsApp)
7. Análise da loja pela tabela fixa (só quem vende a prazo)
8. Faz sentido agendar uma conversa para conhecer o cartão da sua loja?
9. 2 horários da especialista + nome do responsável
10. Vídeo dos 7 segredos e fim

Lembretes: 30 min, no dia seguinte e no outro; sem resposta, vira tarefa no Hub.

## Relatório (por lote de 100 envios, A e B separados)
1. Entregues e lidos — `disparo_leads.status` / `lido_em`
2. Cliques em "Quero conhecer" — `disparo_leads.botao_texto` (novo no PR #172)
3. Vídeos enviados — execuções que começaram
4. Quis agendar — `quer_agendar = sim`
5. Reuniões realizadas e fechamentos — CRM

Depois de 300 envios por versão, a que tiver mais cliques segue sozinha.
