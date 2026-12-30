// NOTAS: criar, editar, buscar, apagar, exportar e importar
let notas = carregar('remo.notas', []);
if (!Array.isArray(notas)) notas = [];
let atual = null; // nota aberta no editor

function gravarNotas() {
  $('#status').textContent = salvar('remo.notas', notas) ? '' : 'Não foi possível salvar neste navegador.';
}

// Monta os cartões, do mais recente ao mais antigo
function listar() {
  const busca = $('#busca').value.toLowerCase();
  const visiveis = notas
    .filter(n => (n.titulo + ' ' + n.texto).toLowerCase().includes(busca))
    .sort((a, b) => !!b.fixa - !!a.fixa || b.data - a.data);
  $('#lista').replaceChildren(...visiveis.map(n => {
    const cartao = document.createElement('button');
    cartao.className = 'papel';
    // textContent mostra o que foi digitado como texto, nunca como código
    [['strong', (n.fixa ? '📌 ' : '') + (n.icone || '📄') + ' ' + (n.titulo || 'Sem título')], ['span', n.texto.slice(0, 120)],
     ['small', new Date(n.data).toLocaleDateString('pt-BR')]].forEach(([tag, valor]) => {
      const el = document.createElement(tag);
      el.textContent = valor;
      cartao.append(el);
    });
    cartao.onclick = () => abrirNota(n);
    return cartao;
  }));
  if (!visiveis.length) $('#lista').textContent = busca ? 'Nada encontrado.' : 'Nenhuma nota ainda.';
}

function abrirNota(nota) {
  atual = nota;
  $('#titulo').value = nota.titulo;
  $('#icone').value = nota.icone || '📄';
  $('#fixar').textContent = nota.fixa ? 'Desafixar' : 'Fixar';
  abrirBlocos(nota);
  $('#apagar').textContent = 'Apagar';
  $('#editor').showModal();
  desenharBlocos(nota.titulo || nota.texto ? -1 : 0);
}

function novaNota() {
  const nota = { id: Date.now().toString(36) + Math.random().toString(36).slice(2), titulo: '', texto: '', data: Date.now() };
  notas.push(nota);
  abrirNota(nota);
}

// Salva sozinho a cada tecla
function editarNota() {
  Object.assign(atual, { titulo: $('#titulo').value, icone: $('#icone').value, blocos, texto: blocos.map(b => b.txt).join('\n'), data: Date.now() });
  gravarNotas();
}

function fixarNota() {
  atual.fixa = !atual.fixa;
  $('#fixar').textContent = atual.fixa ? 'Desafixar' : 'Fixar';
  gravarNotas();
}

// Pede um segundo clique para confirmar
function apagarNota() {
  if ($('#apagar').textContent === 'Apagar') {
    $('#apagar').textContent = 'Clique de novo para apagar';
    return;
  }
  notas = notas.filter(n => n !== atual);
  gravarNotas();
  $('#editor').close();
}

// Ao fechar, descarta a nota que ficou em branco
function fecharNota() {
  if (atual && !atual.titulo.trim() && !atual.texto.trim()) notas = notas.filter(n => n !== atual);
  atual = null;
  listar();
}

function exportarNotas() {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(notas, null, 2)], { type: 'application/json' }));
  link.download = 'remo-notas.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// Junta o arquivo com as notas atuais; em caso de repetida, fica a mais nova
async function importarNotas(arquivo) {
  try {
    const novas = JSON.parse(await arquivo.text());
    const valida = n => n && typeof n.id === 'string' && typeof n.titulo === 'string'
      && typeof n.texto === 'string' && Number.isFinite(n.data);
    if (!Array.isArray(novas) || !novas.every(valida)) throw new Error('formato');
    const porId = new Map(notas.map(n => [n.id, n]));
    novas.forEach(n => { if (!porId.has(n.id) || porId.get(n.id).data < n.data) porId.set(n.id, n); });
    notas = [...porId.values()];
    gravarNotas();
    listar();
  } catch (e) {
    $('#status').textContent = 'Esse arquivo não é uma cópia de notas do Remo.';
  }
}
