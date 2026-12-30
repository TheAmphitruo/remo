# Remo

App pessoal de mini ferramentas, escolhidas na **hotbar** (barra inferior). Feito só com HTML, CSS e JavaScript.

## Ferramentas
### Pomodoro
- Fases: foco (25 min), pausa curta (5 min) e pausa longa (15 min, após 4 sessões).
- Anel de progresso, Iniciar / Pausar / Retomar e botão de parar.
- Tempos e número de sessões configuráveis.
- Três bipes ao fim de cada fase e tempo no título da aba.
- Modo foco: os controles somem durante a contagem e voltam ao mexer ou tocar.

### Notes
- Cartões com ícone, título, começo do texto e data; notas fixadas aparecem primeiro.
- Página em tela cheia, feita de blocos, inspirada no Notion.
- Digite `/` numa linha vazia para escolher: Texto, Título, Lista, Tarefa ou Citação.
- Atalhos no começo da linha: `# ` título, `- ` lista, `[] ` tarefa, `> ` citação.
- Enter cria um bloco; Shift+Enter quebra a linha; apagar no começo junta com o bloco de cima.
- Salvamento automático, busca e exclusão com confirmação.
- **Exportar** baixa a cópia `remo-notas.json`; **Importar** junta essa cópia às notas atuais.

## Como usar
Abra o `index.html` no navegador. Não precisa instalar nada. A internet é usada para carregar as fontes.

## Publicar (GitHub Pages)
Envie **todos os arquivos e pastas** ao repositório e, em **Settings → Pages**, publique a branch `main`.
Coloque o `favicon.png` (ícone da aba) ao lado do `index.html`.

## Arquivos
- `index.html`: estrutura das telas.
- `css/style.css`: aparência e animações.
- `js/armazenamento.js`: ler e gravar no navegador.
- `js/som.js`: bipes.
- `js/pomodoro.js`: contagem e fases.
- `js/notas.js`: lista, salvamento e cópia das notas.
- `js/editor.js`: blocos e menu `/`.
- `js/app.js`: liga botões às funções e inicia o app.

## Visual
Caveat (principal), DM Mono (secundária), fundo cinza pontilhado claro/escuro e destaque âmbar `#e2a32e`.

## Limitações
- Dados ficam só no aparelho; limpar os dados do navegador apaga tudo. Exporte de vez em quando.
- Recarregar a página zera a contagem em andamento.
- No celular, o bipe pode falhar em segundo plano.
