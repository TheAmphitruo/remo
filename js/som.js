// SOM: os três bipes do fim de cada fase
let audio;
// O navegador só libera áudio depois de um clique
function prepararSom() {
  try { audio = audio || new AudioContext(); audio.resume(); } catch (e) {}
}
function apitar() {
  if (!audio) return;
  [0, .3, .6].forEach(atraso => {
    const nota = audio.createOscillator(), volume = audio.createGain();
    const inicio = audio.currentTime + atraso;
    nota.frequency.value = 660;
    volume.gain.setValueAtTime(.2, inicio);
    volume.gain.exponentialRampToValueAtTime(.001, inicio + .25);
    nota.connect(volume).connect(audio.destination);
    nota.start(inicio);
    nota.stop(inicio + .25);
  });
}
