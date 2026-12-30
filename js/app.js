// APP: liga os botões às funções e inicia o Remo
let espia;

// Durante o foco, mexer ou tocar mostra os controles por 3 segundos
function espiar() {
  if (!relogio || $('#pomodoro').hidden) return;
  document.body.classList.remove('foco');
  clearTimeout(espia);
  espia = setTimeout(() => {
    if (relogio && !$('#pomodoro').hidden) document.body.classList.add('foco');
  }, 3000);
}
['pointermove', 'pointerdown', 'keydown'].forEach(evento => addEventListener(evento, espiar));

// Hotbar: troca de ferramenta (o Pomodoro continua contando)
document.querySelectorAll('[data-tela]').forEach(botao => botao.onclick = () => {
  document.querySelectorAll('[data-tela]').forEach(b => {
    $('#' + b.dataset.tela).hidden = b !== botao;
    b.toggleAttribute('aria-current', b === botao);
  });
  document.body.classList.remove('foco');
  espiar();
});

// Pomodoro
$('#play').onclick = () => relogio ? pausar() : iniciar();
$('#parar').onclick = () => irPara(fase);
document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => irPara(b.dataset.f));

// Configurações
$('#abrir').onclick = () => {
  for (const k in cfg) $('#' + k).value = cfg[k];
  $('#dlg').returnValue = '';
  $('#dlg').showModal();
};
$('#dlg').onclose = () => {
  if ($('#dlg').returnValue !== 'salvar') return;
  const antes = total();
  for (const k in cfg) cfg[k] = Math.round(+$('#' + k).value) || cfg[k];
  salvar('remo.pomodoro', cfg);
  if (total() !== antes) irPara(fase); else desenhar();
};

// Notas
$('#nova').onclick = novaNota;
$('#busca').oninput = listar;
$('#titulo').oninput = $('#icone').onchange = editarNota;
$('#fixar').onclick = fixarNota;
$('#apagar').onclick = apagarNota;
$('#fechar').onclick = () => $('#editor').close();
$('#editor').onclose = fecharNota;
$('#exportar').onclick = exportarNotas;
$('#importar').onclick = () => $('#arquivo').click();
$('#arquivo').onchange = e => {
  if (e.target.files[0]) importarNotas(e.target.files[0]);
  e.target.value = '';
};

irPara('foco');
listar();
