# Produtos

Uma pasta por produto. Tudo que o Claude precisa saber para fazer vídeos daquele produto fica nela.

```
produtos/
  _modelo/              ← copie esta pasta para criar um produto novo
  <nome-do-produto>/
    produto.md          ← conhecimento: o que é, para quem, provas, oferta, grafia
    estilo.md           ← estilo de vídeo escolhido (do catálogo em estilos/)
    roteiros/           ← um arquivo por roteiro (AAAA-MM-DD-tema.md)
    videos/             ← projetos de edição (brutos, cortes, render) — não vai para o git
```

## Criar um produto novo

1. Copie `_modelo/` para `produtos/<nome-em-minusculo-com-hifen>/`.
2. Preencha `produto.md` (ou peça: "preenche o produto.md do X com estas informações: …").
3. Escolha os estilos em `estilo.md` olhando `estilos/catalogo-de-estilos.md` ou o grafo
   (`graphify-out/graph.html`).

## Pedir um vídeo

Comece a conversa dizendo o produto: **"Produto: X. Faz um vídeo sobre …"**. O Claude lê
`produto.md` + `estilo.md` daquele produto antes de escrever roteiro ou editar.
