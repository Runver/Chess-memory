// ===== Chess Memory — lógica do jogo =====
// Baseado na estrutura do tutorial da Marina Ferreira, com customizações:
// tema de xadrez, visual neon, cronômetro, contador de jogadas e overlay de vitória.

const GRID = document.querySelector('.grid-memoria');
const PAINEL_JOGADAS = document.getElementById('jogadas');
const PAINEL_PARES = document.getElementById('pares');
const PAINEL_TEMPO = document.getElementById('tempo');
const OVERLAY_VITORIA = document.getElementById('vitoria');
const ESTATISTICAS = document.getElementById('estatisticas');
const BTN_REINICIAR = document.getElementById('reiniciar');
const BTN_JOGAR_NOVAMENTE = document.getElementById('jogar-novamente');

// Ícones do tema "xadrez" — só as peças pretas (formatos distintos,
// evita confundir a versão branca (♔) com a preta (♚) da mesma peça)
const ICONES = ['♚', '♛', '♜', '♝', '♞', '♟'];

let primeiraCarta = null;
let segundaCarta = null;
let travarTabuleiro = false;
let jogadas = 0;
let paresEncontrados = 0;
let timer = null;
let segundos = 0;

// --- Criação e embaralhamento do baralho ---
function criarBaralho() {
  // cada ícone entra 2x; o sort aleatório serve para "embaralhar"
  return [...ICONES, ...ICONES].sort(() => Math.random() - 0.5);
}

function montarTabuleiro() {
  GRID.innerHTML = '';
  jogadas = 0;
  paresEncontrados = 0;
  segundos = 0;
  pararCronometro();
  atualizarPainel();
  travarTabuleiro = false;
  primeiraCarta = null;
  segundaCarta = null;

  criarBaralho().forEach(icone => {
    const carta = document.createElement('div');
    carta.classList.add('carta');
    carta.dataset.icone = icone;
    carta.innerHTML = `
      <div class="face frente">❔</div>
      <div class="face verso">${icone}</div>
    `;
    GRID.appendChild(carta);
  });
}

// --- Virar carta ---
function virarCarta(carta) {
  if (travarTabuleiro) return;
  if (carta === primeiraCarta) return; // clicou na mesma carta duas vezes
  if (carta.classList.contains('combinada')) return;

  carta.classList.add('virada');
  iniciarCronometro();

  if (!primeiraCarta) {
    primeiraCarta = carta;
    return;
  }

  segundaCarta = carta;
  jogadas++;
  atualizarPainel();
  checarPar();
}

// Som de acerto (toca quando encontra um par)
const SOM_ACERTO = new Audio('confirm.wav');
SOM_ACERTO.volume = 0.6;

// Som de vitória (toca quando fecha o tabuleiro inteiro)
const SOM_VITORIA = new Audio('win.wav');
SOM_VITORIA.volume = 0.7;

// --- Verificar se as duas cartas viradas formam um par ---
function checarPar() {
  const acertou = primeiraCarta.dataset.icone === segundaCarta.dataset.icone;
  if (acertou) {
    marcarCombinadas();
  } else {
    marcarErro();
  }
}

function marcarCombinadas() {
  SOM_ACERTO.currentTime = 0; // reinicia o áudio se tocar duas vezes seguidas
  SOM_ACERTO.play().catch(() => {}); // ignora se o navegador bloquear
  primeiraCarta.classList.add('combinada');
  segundaCarta.classList.add('combinada');
  paresEncontrados++;
  atualizarPainel();
  limparSelecao();

  if (paresEncontrados === ICONES.length) {
    pararCronometro();
    // espera 1s pro som do par terminar antes de tocar o de vitória
    setTimeout(() => {
      SOM_VITORIA.currentTime = 0;
      SOM_VITORIA.play().catch(() => {});
      mostrarVitoria();
    }, 1000);
  }
}

function marcarErro() {
  travarTabuleiro = true;
  primeiraCarta.classList.add('erro');
  segundaCarta.classList.add('erro');

  const cartaA = primeiraCarta;
  const cartaB = segundaCarta;

  setTimeout(() => {
    cartaA.classList.remove('virada', 'erro');
    cartaB.classList.remove('virada', 'erro');
    limparSelecao();
  }, 900);
}

function limparSelecao() {
  primeiraCarta = null;
  segundaCarta = null;
  travarTabuleiro = false;
}

// --- Painel e cronômetro ---
function atualizarPainel() {
  PAINEL_JOGADAS.textContent = String(jogadas).padStart(2, '0');
  PAINEL_PARES.textContent = `${paresEncontrados}/${ICONES.length}`;
}

function iniciarCronometro() {
  if (timer) return;
  timer = setInterval(() => {
    segundos++;
    const m = String(Math.floor(segundos / 60)).padStart(2, '0');
    const s = String(segundos % 60).padStart(2, '0');
    PAINEL_TEMPO.textContent = `${m}:${s}`;
  }, 1000);
}

function pararCronometro() {
  clearInterval(timer);
  timer = null;
  PAINEL_TEMPO.textContent = '00:00';
}

function mostrarVitoria() {
  const m = String(Math.floor(segundos / 60)).padStart(2, '0');
  const s = String(segundos % 60).padStart(2, '0');
  ESTATISTICAS.textContent = `${jogadas} jogadas em ${m}:${s} ⚡`;
  OVERLAY_VITORIA.hidden = false;
}

// --- Delegação de eventos: uma única escuta para o tabuleiro inteiro ---
GRID.addEventListener('click', event => {
  const carta = event.target.closest('.carta');
  if (carta) virarCarta(carta);
});

BTN_REINICIAR.addEventListener('click', () => {
  OVERLAY_VITORIA.hidden = true;
  montarTabuleiro();
});

BTN_JOGAR_NOVAMENTE.addEventListener('click', () => {
  OVERLAY_VITORIA.hidden = true;
  montarTabuleiro();
});

montarTabuleiro();
