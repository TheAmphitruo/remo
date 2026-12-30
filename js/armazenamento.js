// ARMAZENAMENTO: lê e grava dados no navegador (localStorage)
const $ = seletor => document.querySelector(seletor);

// Devolve o dado salvo, ou o "padrao" se ainda não houver nada
function carregar(chave, padrao) {
  try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; }
  catch (e) { return padrao; }
}
// Devolve true se conseguiu gravar
function salvar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); return true; }
  catch (e) { return false; }
}
