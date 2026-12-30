// EDITOR DE BLOCOS (inspirado no Notion): cada linha da nota é um "bloco"
const TIPOS = {
  p: 'Texto', h: 'Título', li: 'Lista', todo: 'Tarefa', quote: 'Citação'
};
// Atalhos: digitar isto no começo da linha muda o tipo do bloco
const ATALHOS = { '# ': 'h', '- ': 'li', '[] ': 'todo', '> ': 'quote' };
let blocos = [];

// Notas antigas só tinham "texto": cada linha vira um bloco
function abrirBlocos(nota) {
  const lista = Array.isArray(nota.blocos) && nota.blocos.length
    ? nota.blocos : nota.texto.split('\n').map(txt => ({ t: 'p', txt }));
  blocos = lista.map(b => ({ t: TIPOS[b?.t] ? b.t : 'p', txt: String(b?.txt ?? ''), ok: !!b?.ok }));
}

const ajustarAltura = campo => { campo.style.height = 'auto'; campo.style.height = campo.scrollHeight + 'px'; };

// Desenha os blocos; "foco" é o bloco que recebe o cursor
function desenharBlocos(foco, posicao) {
  $('#blocos').replaceChildren(...blocos.map(criarLinha));
  document.querySelectorAll('#blocos textarea').forEach(ajustarAltura);
  const campo = document.querySelectorAll('#blocos textarea')[foco];
  if (campo) {
    campo.focus();
    const p = posicao ?? campo.value.length;
    campo.setSelectionRange(p, p);
  }
}

function mudarTipo(i, tipo) {
  blocos[i] = { t: tipo, txt: '', ok: false };
  desenharBlocos(i);
  editarNota();
}

function criarLinha(bloco, i) {
  const linha = document.createElement('div');
  linha.className = 'bloco ' + bloco.t + (bloco.ok ? ' feito' : '');
  if (bloco.t === 'todo') {
    const caixa = document.createElement('input');
    caixa.type = 'checkbox';
    caixa.checked = bloco.ok;
    caixa.setAttribute('aria-label', 'Tarefa concluída');
    caixa.onchange = () => { bloco.ok = caixa.checked; linha.classList.toggle('feito', bloco.ok); editarNota(); };
    linha.append(caixa);
  }
  const campo = document.createElement('textarea');
  campo.rows = 1;
  campo.value = bloco.txt;
  campo.placeholder = 'Escreva, ou digite / para escolher um bloco';
  campo.setAttribute('aria-label', TIPOS[bloco.t]);
  campo.oninput = () => {
    const atalho = Object.keys(ATALHOS).find(a => campo.value.startsWith(a));
    if (atalho && bloco.t === 'p') {
      bloco.t = ATALHOS[atalho];
      bloco.txt = campo.value.slice(atalho.length);
      desenharBlocos(i, 0);
    } else {
      bloco.txt = campo.value;
      ajustarAltura(campo);
      linha.querySelector('.menu')?.remove();
      if (campo.value === '/') linha.append(criarMenu(i));
    }
    editarNota();
  };
  campo.onkeydown = e => teclar(e, i);
  linha.append(campo);
  return linha;
}

// Menu que aparece ao digitar "/"
function criarMenu(i) {
  const menu = document.createElement('div');
  menu.className = 'menu';
  for (const [tipo, nome] of Object.entries(TIPOS)) {
    const botao = document.createElement('button');
    botao.className = 'pilula';
    botao.textContent = nome;
    botao.onclick = () => mudarTipo(i, tipo);
    menu.append(botao);
  }
  return menu;
}

// Enter cria um bloco; apagar no começo da linha junta com o de cima
function teclar(e, i) {
  if (e.isComposing) return;
  const campo = e.target, bloco = blocos[i];
  const inicio = campo.selectionStart, final = campo.selectionEnd;
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (!bloco.txt && bloco.t !== 'p') return mudarTipo(i, 'p');
    const resto = bloco.txt.slice(final);
    bloco.txt = bloco.txt.slice(0, inicio);
    const tipo = bloco.t === 'li' || bloco.t === 'todo' ? bloco.t : 'p';
    blocos.splice(i + 1, 0, { t: tipo, txt: resto, ok: false });
    desenharBlocos(i + 1, 0);
    editarNota();
  } else if (e.key === 'Backspace' && inicio === 0 && final === 0) {
    if (bloco.t !== 'p') { e.preventDefault(); bloco.t = 'p'; desenharBlocos(i, 0); }
    else if (i > 0) {
      e.preventDefault();
      const posicao = blocos[i - 1].txt.length;
      blocos[i - 1].txt += bloco.txt;
      blocos.splice(i, 1);
      desenharBlocos(i - 1, posicao);
    } else return;
    editarNota();
  }
}
