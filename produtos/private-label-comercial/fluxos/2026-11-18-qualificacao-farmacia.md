---
tipo: fluxo-whatsapp
nome: "Qualificação do crediário · Farmácias"
produto: private_label
ramos: ["Farmácia"]
status: rascunho
base: "formularioCrediarioPrivateLabel (CobrancaManagerBackend/server/formularios-core.js)"
inicio: video_farmacia
video_principal: "produtos/private-label-comercial/videos/2026-11-18-fiado-farmacia/Private-Label-fiado-farmacia-whatsapp.mp4"
atualizado_em: 2026-11-18
---

# Qualificação do crediário · Farmácias

Fluxo disparado quando a farmácia toca no botão do template. Envia o vídeo e, logo abaixo, a primeira pergunta.
A definição completa, no formato do construtor de formulários do Topcard Hub, está em [Definição do fluxo](#definição-do-fluxo).

## Pendências antes de publicar

| # | Pendência | Onde entra | Situação (18/11/2026) |
|---|---|---|---|
| 1 | Enviar o vídeo da farmácia ao hub-storage e preencher o link público | `{{VIDEO_FARMACIA_URL}}` | Feito: `https://n8n-evo-hub-storage.bnsiel.easypanel.host/formularios/videos/fiado-farmacia.mp4` (SHA-256 confere) |
| 2 | Preencher o link público do vídeo dos 7 segredos | `{{VIDEO_SEGREDOS_URL}}` | Feito: `https://n8n-evo-hub-storage.bnsiel.easypanel.host/formularios/videos/7-segredos-do-crediario.mp4` |
| 3 | Escolher o grupo de agenda da especialista | `acao.grupo_id` do passo `p7_agenda` | Feito: o Hub usa o mesmo grupo do Private Label (o que tem "private" ou "especialista" no nome). Conferir na tela antes de confirmar |
| 4 | Corrigir a conta da ação `analise_crediario` (usa o maior número da faixa de clientes) | `analiseCrediario` em `server/formularios-core.js` | Decidido manter a conta como está (Enzo, 18/11/2026) |
| 5 | Trocar "loja" por "farmácia" nos textos fixos da ação `analise_crediario` | `acao.negocio: "farmácia"` no passo `analise` | Feito |
| 6 | Validar o texto do botão do template | Template da Meta | Aberto (não bloqueia) |

O formulário é criado sozinho no Hub, em rascunho, na primeira subida do servidor depois do deploy (semente `crediario_farmacia_v1`). Depois é só abrir em Formulários e clicar em Confirmar para verificar e publicar no Typebot.

## Vídeos

### Vídeo principal: `video_farmacia`

| Campo | Valor |
|---|---|
| Arquivo para envio | `produtos/private-label-comercial/videos/2026-11-18-fiado-farmacia/Private-Label-fiado-farmacia-whatsapp.mp4` |
| Caminho completo | `C:\Users\Enzo\Desktop\editar-videos-com-ia\produtos\private-label-comercial\videos\2026-11-18-fiado-farmacia\Private-Label-fiado-farmacia-whatsapp.mp4` |
| Formato | MP4, H.264, 720×1280, 30 fps |
| Duração | 54,4 s |
| Tamanho | 3.155.421 bytes (3,2 MB) |
| SHA-256 | `b9182101d9b7dbc8e2079afb5001559122a6486ad2bffae6c7d90720215fca0e` |
| Upload | `POST /api/formularios/midia` (campo `arquivo`), bucket `formularios`. A resposta traz a `url` pública. |

Versão em qualidade máxima, só para arquivo (não usar no disparo): `Private-Label-fiado-farmacia.mp4`, 1080×1920, 19,7 MB, SHA-256 `74fb59ad1fb0b001428bc27f0bed33708ffe64c6974571c4ffa5be6bf9a0a7ba`.

### Vídeo final: `video_segredos`

Já existe no hub-storage: bucket `formularios`, caminho `videos/7-segredos-do-crediario.mp4`.

## Template que antecede o fluxo

```text
Olá, tudo bem? Aqui é a Mariana, da Topcard.

Esse é o cartão da *{{1}}*. *Ele ainda não existe*, mas pode estar na carteira dos seus clientes.

É o seu fiado transformado em crediário próprio: cada cliente com limite, fatura com dia certo para pagar e a cobrança feita por nós. Assim, quem compra a prazo continua comprando com você, e não na rede da esquina.

E com o mesmo cartão a sua farmácia pode fechar convênio com as empresas da cidade, com desconto em folha, como fazem as grandes redes.

*Posso te mostrar como funciona?*
```

## Mapa do fluxo

```mermaid
flowchart TD
  A[video_farmacia] --> B{p1_vende_prazo}
  B -- Sim --> C[p2_clientes] --> D[p3_vendas] --> E[p4_antigos] --> F{p5_decisor}
  B -- Não --> R{reversao}
  R -- Sim, quero conhecer --> F
  R -- Agora não --> Z[fim_encerramento]
  F -- Eu, sozinho ou com sócio --> T{tem_analise}
  F -- Outra pessoa --> G[p5_contato_decisor] --> T
  T -- vende_prazo = sim --> H[analise] --> I{p6_agendar}
  T -- vende_prazo = nao --> I
  I -- Sim --> J[p7_agenda] --> K{agendou}
  I -- Não --> Z
  K -- agenda_ok = sim --> L[video_segredos] --> M[fim_agendado]
  K -- agenda_ok = nao --> N[fim_sem_horario]
```

## Perguntas

| Passo | Variável | Pergunta | Opções (`valor`) |
|---|---|---|---|
| `p1_vende_prazo` | `vende_prazo` | Sua farmácia vende fiado ou a prazo hoje? | Sim (`sim`) · Não (`nao`) |
| `p2_clientes` | `clientes_crediario` | Quantos clientes compram fiado na sua farmácia? | Até 50 (`ate_50`) · 51 a 100 (`51_100`) · 101 a 150 (`101_150`) · 151 a 200 (`151_200`) · Mais de 200 (`mais_200`) |
| `p3_vendas` | `vendas_crediario` | Quanto a farmácia vende por mês no fiado? | Até R$ 20 mil (`ate_20k`) · R$ 20 mil a R$ 40 mil (`20_40k`) · R$ 40 mil a R$ 60 mil (`40_60k`) · R$ 60 mil a R$ 80 mil (`60_80k`) · Acima de R$ 80 mil (`mais_80k`) |
| `p4_antigos` | `valores_antigos` | Você tem fiado atrasado para receber? | Sim (`sim`) · Não (`nao`) |
| `reversao` | `quer_conhecer` | Quer conhecer como funciona? | Sim, quero conhecer (`sim`) · Agora não (`nao`) |
| `p5_decisor` | `decisor` | Quem toma as decisões na farmácia? | Eu, sozinho(a) (`sozinho`) · Eu, com sócio(a) (`com_socio`) · Outra pessoa (`outra_pessoa`) |
| `p5_contato_decisor` | `contato_decisor` | Qual o nome e o WhatsApp de quem toma as decisões? | Texto livre |
| `p6_agendar` | `quer_agendar` | Faz sentido agendar uma conversa para conhecer o cartão da sua farmácia? | Sim (`sim`) · Não (`nao`) |
| `p7_agenda` | `nome_responsavel` | Qual o nome do responsável que vai receber o contato da nossa especialista? | Texto livre, depois de escolher o horário |

Não renomeie `clientes_crediario`, `vendas_crediario`, `valores_antigos`, `decisor` e `contato_decisor`: a análise e o resumo da especialista leem esses nomes e os valores das opções.

## Resultado da qualificação

| Resultado | Regra | Próxima ação |
|---|---|---|
| Qualificada | `agenda_ok = sim` | Reunião criada; a especialista recebe o resumo das respostas |
| Decisor indicado | `decisor = outra_pessoa` | Usar `contato_decisor` para falar com quem decide |
| Sem horário | `quer_agendar = sim` e `agenda_ok` diferente de `sim` | Atendimento humano retoma o contato |
| Encerrada | `quer_conhecer = nao` ou `quer_agendar = nao` | Sai do fluxo |
| Abandono | Sem resposta depois dos 3 lembretes | Cria uma tarefa no Hub |

## Definição do fluxo

```json
{
  "inicio": "video_farmacia",
  "abertura": "",
  "passos": [
    {
      "id": "video_farmacia",
      "tipo": "video",
      "titulo": "Vídeo · Cartão da farmácia",
      "url": "{{VIDEO_FARMACIA_URL}}",
      "texto": "Ótimo! Veja em 1 minuto como funciona 👇",
      "ir_para": "p1_vende_prazo"
    },
    {
      "id": "p1_vende_prazo",
      "tipo": "opcoes",
      "titulo": "P1 · Vende a prazo",
      "variavel": "vende_prazo",
      "texto": "*1/5* · Sua farmácia vende fiado ou a prazo hoje?",
      "opcoes": [
        { "texto": "Sim", "valor": "sim", "ir_para": "p2_clientes" },
        { "texto": "Não", "valor": "nao", "ir_para": "reversao" }
      ]
    },
    {
      "id": "p2_clientes",
      "tipo": "opcoes",
      "titulo": "P2 · Clientes no fiado",
      "variavel": "clientes_crediario",
      "texto": "*2/5* · Quantos clientes compram fiado na sua farmácia?",
      "opcoes": [
        { "texto": "Até 50", "valor": "ate_50", "ir_para": "p3_vendas" },
        { "texto": "51 a 100", "valor": "51_100", "ir_para": "p3_vendas" },
        { "texto": "101 a 150", "valor": "101_150", "ir_para": "p3_vendas" },
        { "texto": "151 a 200", "valor": "151_200", "ir_para": "p3_vendas" },
        { "texto": "Mais de 200", "valor": "mais_200", "ir_para": "p3_vendas" }
      ]
    },
    {
      "id": "p3_vendas",
      "tipo": "opcoes",
      "titulo": "P3 · Vendas no fiado",
      "variavel": "vendas_crediario",
      "texto": "*3/5* · Quanto a farmácia vende por mês no fiado?",
      "opcoes": [
        { "texto": "Até R$ 20 mil", "valor": "ate_20k", "ir_para": "p4_antigos" },
        { "texto": "R$ 20 mil a R$ 40 mil", "valor": "20_40k", "ir_para": "p4_antigos" },
        { "texto": "R$ 40 mil a R$ 60 mil", "valor": "40_60k", "ir_para": "p4_antigos" },
        { "texto": "R$ 60 mil a R$ 80 mil", "valor": "60_80k", "ir_para": "p4_antigos" },
        { "texto": "Acima de R$ 80 mil", "valor": "mais_80k", "ir_para": "p4_antigos" }
      ]
    },
    {
      "id": "p4_antigos",
      "tipo": "opcoes",
      "titulo": "P4 · Fiado atrasado",
      "variavel": "valores_antigos",
      "texto": "*4/5* · Você tem fiado atrasado para receber?",
      "opcoes": [
        { "texto": "Sim", "valor": "sim", "ir_para": "p5_decisor" },
        { "texto": "Não", "valor": "nao", "ir_para": "p5_decisor" }
      ]
    },
    {
      "id": "reversao",
      "tipo": "opcoes",
      "titulo": "Reversão (não vende a prazo)",
      "variavel": "quer_conhecer",
      "texto": "Entendi! E se a sua farmácia pudesse vender a prazo com segurança?\n\nCom limite por cliente e cobrança organizada, quem compra a prazo continua comprando com você, e não na rede da esquina. E com o mesmo cartão você pode fechar convênio com as empresas da cidade, com desconto em folha.\n\nQuer conhecer como funciona?",
      "opcoes": [
        { "texto": "Sim, quero conhecer", "valor": "sim", "ir_para": "p5_decisor" },
        { "texto": "Agora não", "valor": "nao", "ir_para": "fim_encerramento" }
      ]
    },
    {
      "id": "p5_decisor",
      "tipo": "opcoes",
      "titulo": "P5 · Quem decide",
      "variavel": "decisor",
      "texto": "*5/5* · Quem toma as decisões na farmácia?",
      "opcoes": [
        { "texto": "Eu, sozinho(a)", "valor": "sozinho", "ir_para": "tem_analise" },
        { "texto": "Eu, com sócio(a)", "valor": "com_socio", "ir_para": "tem_analise" },
        { "texto": "Outra pessoa", "valor": "outra_pessoa", "ir_para": "p5_contato_decisor" }
      ]
    },
    {
      "id": "p5_contato_decisor",
      "tipo": "texto",
      "titulo": "P5 · Contato do decisor",
      "variavel": "contato_decisor",
      "texto": "Qual o nome e o WhatsApp de quem toma as decisões?",
      "ir_para": "tem_analise"
    },
    {
      "id": "tem_analise",
      "tipo": "condicao",
      "titulo": "Vende a prazo?",
      "condicao": { "variavel": "vende_prazo", "igual": "sim", "entao": "analise", "senao": "p6_agendar" }
    },
    {
      "id": "analise",
      "tipo": "acao",
      "titulo": "Análise da farmácia",
      "acao": { "tipo": "analise_crediario", "negocio": "farmácia" },
      "ir_para": "p6_agendar"
    },
    {
      "id": "p6_agendar",
      "tipo": "opcoes",
      "titulo": "P6 · Agendar conversa",
      "variavel": "quer_agendar",
      "texto": "Faz sentido agendar uma conversa para conhecer o cartão da sua farmácia?",
      "opcoes": [
        { "texto": "Sim", "valor": "sim", "ir_para": "p7_agenda" },
        { "texto": "Não", "valor": "nao", "ir_para": "fim_encerramento" }
      ]
    },
    {
      "id": "p7_agenda",
      "tipo": "acao",
      "titulo": "P7 e P8 · Horário e responsável",
      "texto": "Ótimo! Escolha o melhor horário para a nossa especialista falar com você:",
      "acao": {
        "tipo": "agenda",
        "grupo_id": 0,
        "max_horarios": 2,
        "mensagem_reservado": "Pronto, reservei {horario} para você ✅",
        "pergunta_texto": "Para finalizar, qual o nome do responsável que vai receber o contato da nossa especialista?",
        "pergunta_variavel": "nome_responsavel",
        "mensagem_ok": "Obrigado, {nome}! Sua conversa está confirmada para {horario}. Nossa especialista vai te ligar ou chamar neste WhatsApp no horário marcado."
      },
      "ir_para": "agendou"
    },
    {
      "id": "agendou",
      "tipo": "condicao",
      "titulo": "Horário confirmado?",
      "condicao": { "variavel": "agenda_ok", "igual": "sim", "entao": "video_segredos", "senao": "fim_sem_horario" }
    },
    {
      "id": "video_segredos",
      "tipo": "video",
      "titulo": "Vídeo · 7 segredos",
      "url": "{{VIDEO_SEGREDOS_URL}}",
      "texto": "Enquanto isso, separei os 7 segredos para o crediário próprio dar lucro 👇",
      "ir_para": "fim_agendado"
    },
    {
      "id": "fim_agendado",
      "tipo": "fim",
      "titulo": "Fim (agendado)",
      "texto": "Na nossa conversa, a especialista vai mostrar como aplicar cada um desses pontos na sua farmácia com o cartão Topcard Private Label.\n\nAté lá! 👋"
    },
    {
      "id": "fim_sem_horario",
      "tipo": "fim",
      "titulo": "Fim (sem horário)"
    },
    {
      "id": "fim_encerramento",
      "tipo": "fim",
      "titulo": "Encerramento",
      "texto": "Tudo bem, entendo!\n\nAgradeço pela atenção e desejo ótimos negócios. Salve meu contato e, quando quiser saber mais sobre o cartão próprio com a marca da sua farmácia, estarei por aqui.\n\nDeus abençoe! 🙏"
    }
  ],
  "followup": {
    "ativo": true,
    "tentativas": 3,
    "abandono_min": 4350,
    "acao_abandono": "tarefa",
    "passos": [
      { "intervalo_min": 30, "texto": "Oi! Ficamos no meio do caminho 😊 Falta pouquinho, é só responder a pergunta abaixo:" },
      { "intervalo_min": 1440, "texto": "Oi, tudo bem? Passando de novo por aqui. São perguntas rápidas para eu te mostrar como o fiado da sua farmácia pode virar crediário próprio. Me responde essa:" },
      { "intervalo_min": 1440, "texto": "Última mensagem por aqui, prometo! Se ainda fizer sentido conhecer o cartão próprio com a marca da sua farmácia, é só responder a pergunta abaixo que eu continuo de onde paramos:" }
    ]
  }
}
```
