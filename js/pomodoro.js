// POMODORO: contagem do tempo, troca de fases e desenho na tela
const cfg = { foco: 25, curta: 5, longa: 15, sessoes: 4, ...carregar('remo.pomodoro', {}) };
const calmo = matchMedia('(prefers-reduced-motion:reduce)');

let fase = 'foco';   // 'foco', 'curta' ou 'longa'
let feitas = 0;      // sessões de foco concluídas
let resta;           // milissegundos que faltam
let fim = 0;         // horário em que a fase termina
let relogio = null;  // repetição ativa (null = parado)

const total = () => cfg[fase] * 60000;

// Atualiza tudo o que aparece na tela
function desenhar() {
  const s = Math.ceil(resta / 1000);
  const tempo = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  $('#tempo').textContent = tempo;
  $('.relogio').classList.toggle('rodando', !!relogio);
  $('#arco').style.strokeDashoffset = 100 * (1 - resta / total());
  $('#play').textContent = relogio ? 'Pausar' : resta < total() ? 'Retomar' : 'Iniciar';
  document.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === fase));
  const info = fase === 'foco'
    ? `Sessão ${Math.min(feitas + 1, cfg.sessoes)} de ${cfg.sessoes}`
    : `${feitas} de ${cfg.sessoes} sessões feitas`;
  if ($('#info').textContent !== info) $('#info').textContent = info;
  document.title = relogio ? tempo + ' · Remo' : 'Remo';
}

function parar() {
  clearInterval(relogio);
  relogio = null;
  document.body.classList.remove('foco');
}

// Muda para uma fase, com o tempo cheio
function irPara(novaFase) {
  parar();
  fase = novaFase;
  resta = total();
  desenhar();
  $('.relogio').classList.remove('fim');
  if (!calmo.matches) $('#tempo').animate(
    [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
    { duration: 350, easing: 'ease-out' });
}

function iniciar() {
  prepararSom();
  fim = Date.now() + resta;
  relogio = setInterval(tique, 200);
  document.body.classList.add('foco');
  desenhar();
}

function pausar() {
  resta = Math.max(0, fim - Date.now());
  parar();
  desenhar();
}

// Roda várias vezes por segundo enquanto o tempo corre
function tique() {
  resta = Math.max(0, fim - Date.now());
  if (resta) return desenhar();
  apitar();
  if (fase === 'foco') {
    feitas++;
    irPara(feitas >= cfg.sessoes ? 'longa' : 'curta');
  } else {
    if (fase === 'longa') feitas = 0;
    irPara('foco');
  }
  $('.relogio').classList.add('fim');
}
