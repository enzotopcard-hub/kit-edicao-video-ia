---
tipo: fluxo-whatsapp
nome: "Qualificação · Moda Infantil (fluxo novo)"
produto: private_label
ramos: ["Moda Infantil"]
status: rascunho
base: "formularioModaInfantil e LINHA_NUTRICAO_INFANTIL (CobrancaManagerBackend/server/formularios-core.js e followup-linhas-core.js)"
inicio: p1_vende_fiado
video_followup: "roteiros/2026-11-24-moda-infantil-followup.md (a produzir)"
atualizado_em: 2026-11-24
---

# Qualificação · Moda Infantil (fluxo novo)

## Por que mudou
Antes do fluxo novo, o lead passava por quatro barreiras antes de falar com alguém: clicar em "Quero", assistir ao vídeo e confirmar, responder as perguntas e só então agendar. As perdas se multiplicavam. O cartão com a mensagem continua igual. Muda o trecho entre o "Quero" e o agendamento: **sem vídeo, só perguntas fechadas e agenda na hora**. O vídeo vai para o follow-up.

## Público e lista
Lojas de roupa infantil de bairro e de cidades do interior, com Instagram ativo. A linha linear de prospecção está no ramo infantil desde 24/11/2026.

## Templates Meta (etapa 1: cartão + mensagem validada, rodar A e B no mesmo volume)
- Categoria: Marketing · Idioma: pt_BR · WABA 2532520327238528 (Mariana 011 (3), a mesma de moda, farmácia e construção)
- Cabeçalho: imagem (no disparo vai o cartão de cada loja, `imagem_url` do lead)
- {{1}}: nome da loja · Rodapé: Topcard Private Label · Botão de resposta rápida: "Quero conhecer"
- Produto no Hub: Private Label · Ramo: Moda Infantil
- A versão A segue o texto validado de `moda_template_1`, trocando "clientes" por "mães que compram com você". A B fala da dor do ramo (a cliente volta a cada estação).

### Versão A — `pl_infantil_a`
```text
Olá, tudo bem? Aqui é a Mariana, da Topcard. Esse é o cartão da *{{1}}*.

*Ele ainda não existe*, mas pode estar na carteira das mães que compram com você. O cartão próprio, com a marca da sua loja, que faz a cliente voltar para comprar com você a cada estação, e não na concorrência ou na internet.

*Posso te mostrar como funciona?*
```

### Versão B — `pl_infantil_b`
```text
Olá, tudo bem? Aqui é a Mariana, da Topcard. Esse é o cartão da *{{1}}*.

Na loja infantil, a cliente compra na volta às aulas e volta no inverno, no aniversário e no Natal. Criança cresce rápido. Mas o fiado fica na notinha, sem dia certo para pagar.

Com o cartão próprio da *{{1}}*, cada cliente tem limite, fatura com dia certo e a cobrança fica com a nossa equipe. E quem tem crédito na sua loja volta a cada estação.

*Posso te mostrar como funciona?*
```

## Fluxo depois do "Quero conhecer" (formulário do Hub)
Abertura: "Que bom! Pra nossa especialista preparar uma proposta do tamanho da sua loja, vou te fazer 5 perguntas rápidas. É só responder com o número, leva menos de 1 minuto."

1. *1/5* · Hoje você vende fiado, na notinha ou no crediário da loja? (Sim / Não → desvio)
2. *2/5* · Mais ou menos quantos clientes compram no fiado com você? (Até 30 / 31 a 100 / Mais de 100)
3. *3/5* · E quanto você vende no fiado por mês, em média? (Até R$ 10 mil / R$ 10 mil a R$ 30 mil / Mais de R$ 30 mil)
4. *4/5* · Tem fiado antigo que ainda falta receber? (Sim / Não)
5. *5/5* · Quem decide sobre as novidades implantadas na empresa? (Eu decido / Eu e meu sócio / Outra pessoa)
   - Sócio ou outra pessoa: "Ótimo, então vale chamar ele(a) pra conversa também. Assim ninguém precisa repassar nada depois. Ele(a) consegue participar?" (Sim, vai participar / Não vai participar). A resposta separa o "frio com risco" na ficha.
6. Agenda logo em seguida: "Perfeito, já tenho o que preciso. Nossa especialista te liga rapidinho pra mostrar como fica na sua loja. Qual horário é melhor?" → 2 horários da agenda real da especialista, dentro das próximas 48h, + "Outro horário".
   - "Outro horário": na hora, mais 2 opções. Se pedir outro de novo, vira tarefa para a especialista chamar em minutos (nunca "me fala quando puder").
   - Depois da escolha: "Combinado! Ficou marcado: (horário). Ela te liga nesse número mesmo, tudo bem?"

Desvio (não vende fiado): "Entendi! E você já vendeu fiado antes e parou por causa de cliente que não pagava?"
- Sim: dor forte, segue para as perguntas 4 e 5 e agenda.
- Não, nunca vendi: encerra com cordialidade e entra na nutrição (linha de follow-up do ramo).

Faixas das perguntas 2 e 3: ponto de partida. Ajustar com as respostas reais (próximo passo 2 do plano).

## Ficha da especialista (vai na reunião e na tarefa)
Classificação | Loja | Cidade | Segmento | Nome | WhatsApp | Data e hora | Vende fiado | Faixa de clientes | Faixa de vendas | Fiado antigo | Quem decide

Classificação (só define a ordem das ligações e como conduzir; todo mundo que completa agenda):
- Quente: vende fiado + fiado antigo + faixa 2 ou 3 (a maior entre clientes e vendas) + decide (sozinho, ou o sócio/decisor vai participar)
- Morno: vende fiado + fiado antigo + faixa 1 · vende fiado sem fiado antigo · parou o fiado por calote
- Frio com risco: não decide e quem decide não vai participar

## Regras de tempo
- Parou no meio da qualificação: em 24h, "Oi, tudo bem? Faltaram só X perguntinhas, consegue me responder?" com a pergunta pendente embaixo. Sem resposta em mais 48h, entra na nutrição.
- "Outro horário": mais 2 opções na hora (automático).
- Faltou à ligação: no mesmo dia, vídeo curto + 2 horários novos. **Pendente no Hub:** a régua de reagendamento ainda não manda vídeo por ramo (hoje é uma imagem por passo para todos os ramos).

## Follow-up com o vídeo: linha "Nutrição · Moda Infantil"
Segue a régua padrão por ramo (24/11/2026), igual para Moda Infantil, Moda, Farmácias e Material de Construção: D+1 vídeo do ramo, D+3 case, D+6 números, D+9 vídeo dos 7 segredos, D+13 objeção, D+20 última. Textos, vídeos e os dados que faltam (case, vendas faturadas, inadimplência média) em `CobrancaManagerBackend/docs/followup/regua-padrao-por-ramo.md`. Até o vídeo infantil ficar pronto, o passo 1 usa o "Cartão na prática" de moda.

Templates `pl_infantil_a` e `pl_infantil_b` enviados à Meta em 24/11/2026 (em análise), imagem de exemplo: cartão da Planeta do Bebê e Kids.

## Preço
Não aparece antes da ligação (o formulário não tem a análise do crediário). Na ligação, a especialista apresenta o preço ao lado do problema dele em reais, usando as faixas das perguntas 2 e 3. Preço antecipado só como teste A/B.

## A conta das 10 reuniões por dia
Envios por dia = 10 ÷ (taxa de "Quero" × qualificação completa × agendamento × comparecimento).
Exemplo hipotético: 8% × 65% × 75% × 70% = 2,7% → cerca de 370 envios por dia. Substituir pelos números reais da última semana.

## Indicadores semanais
- "Quero" ÷ envios
- Qualificações completas ÷ "Quero"
- Agendamentos ÷ qualificações completas
- Comparecimentos ÷ agendamentos
- Propostas ou fechamentos ÷ reuniões realizadas

Meta inicial: reter mais da metade dos leads entre o "Quero" e o agendamento. Abaixo disso, olhar em que pergunta param (Acompanhamento do formulário no Hub) e ajustar só ela.

## Plano
- Semana 1: fluxo novo no ar, 50% dos envios de moda infantil no fluxo novo e 50% no atual, medindo todas as etapas.
- Semana 2: ajustar o ponto de maior perda e recalcular o volume de envios.
- Semanas 3 e 4: manter 10 reuniões qualificadas por dia.
- Segunda especialista: duas semanas seguidas com média de 10 reuniões realizadas por dia, comparecimento estável e fechamento na meta.
