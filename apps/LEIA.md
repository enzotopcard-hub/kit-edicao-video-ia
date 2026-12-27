# Silhueta e Lume

Dois editores de foto que rodam no navegador, publicados como artefatos. Nome, visual, ícones, tatuagens, adesivos e modelos são próprios.

- **Silhueta**: retoque de corpo e rosto. **Lume**: editor geral (recorte, apagador, HD, colagem, lote, 3x4, modelos).
- `comum/`: motor de imagem, IA, ferramentas e casca da tela. `silhueta/` e `lume/`: página de cada app.
- Corpo: só a pessoa se move; o fundo fora dela é copiado da foto pixel por pixel e o espaço que sobra é preenchido com a textura vizinha (`fundoSem`).
- `comum/pessoas.js`: acha as pessoas da foto, separa uma da outra e limita a edição à escolhida.
- Montar: `python3 apps/montar.py <pasta-dos-modelos> <saida>`. Os modelos (uns 85 MB) não ficam no repositório.

## Código aberto usado

| Função | Projeto | Licença |
|---|---|---|
| Rosto, postura, pele/cabelo/fundo | MediaPipe (`@mediapipe/tasks-vision` 0.10.21; Face Landmarker, Pose Landmarker lite, Selfie Multiclass) | Apache 2.0 |
| Recorte de objetos | U²-Net (`u2netp.onnx`, publicado pelo rembg) | Apache 2.0 |
| Apagar e expandir | MI-GAN (`migan_pipeline_v2.onnx`) | MIT |
| Melhorar em HD | Real-ESRGAN (`realesr-general-x4v3.onnx`) | BSD 3-Clause |
| Rodar os modelos | ONNX Runtime Web 1.20.1 | MIT |
| Ícones | Lucide 0.468.0 | ISC |
