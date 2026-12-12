# ♟️ Chess Memory

Jogo da memória com **tema de xadrez**, desenvolvido em **HTML5, CSS3 e JavaScript puro** — sem frameworks, sem bibliotecas.

> Projeto Integrado — Tecnólogo em Jogos Digitais (Anhanguera)

## 🎮 Como jogar

1. Abra o `index.html` no navegador (ou use a extensão **Live Server** do VS Code)
2. Clique nas cartas para virar e encontre os pares das peças: ♚ ♛ ♜ ♝ ♞ ♟
3. Acertou? A carta fica verde e ouve o som de confirmação
4. Errou? A carta treme em vermelho e desvira sozinha
5. Fechou o tabuleiro? Vitória com som e estatísticas da rodada 🏆

## ✨ Customizações

- Tema visual neon com peças de xadrez
- Cartas com efeito de virar em 3D (`rotateY`)
- Efeitos: pulso verde no acerto, tremor no erro
- Cronômetro, contador de jogadas e painel de pares
- Sons de acerto (`confirm.wav`) e vitória (`win.wav`)
- Totalmente responsivo (funciona no celular)

## 🛠️ Tecnologias

| Arquivo | Papel |
|---|---|
| `index.html` | Estrutura da página (tabuleiro, painel, overlay) |
| `style.css` | Visual neon, efeito 3D das cartas, responsividade |
| `script.js` | Lógica do jogo: embaralhar, virar, pares, cronômetro |

Baseado na estrutura do [tutorial do jogo da memória da Marina Ferreira](https://marina-ferreira.github.io/tutorials/js/memory-game.pt-br/), com customizações próprias.
