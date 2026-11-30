# Como adicionar novas aulas ao Site de Revisão

Este projeto foi feito para funcionar **100% offline** — basta dar duplo clique no arquivo `index.html` para abrir no navegador e projetar em sala.

## Passos para cadastrar uma nova aula

1. **Duplique o arquivo de exemplo**
   - Copie `aulas/psicofarmacologia.js` dentro da pasta `aulas/` e renomeie para o tema da nova aula (sem espaços ou acentos, ex.: `aulas/antibioticos.js`).

2. **Edite o conteúdo da nova aula**
   - Troque `id`, `titulo`, `disciplina`, `descricao`, `blocos` e a lista de `questoes`.
   - Tipos aceitos em cada questão:
     - `tipo: "objetiva"` — questão de múltipla escolha com 4 `alternativas` e índice `correta` (`0` = A, `1` = B, `2` = C, `3` = D).
     - `tipo: "aberta"` — caso clínico de debate aberto sem alternativas, com revelação passo a passo dos itens em `passosExplicacao`.
   - Opcionalmente, um passo de explicação pode receber `destaque: "alerta"` para aparecer em caixa de aviso didático (como a correção do Slide 7).

3. **Registre o arquivo no `index.html`**
   - Abra `index.html`, localize o comentário `<!-- ARQUIVOS DE AULAS -->` e adicione uma linha:
     ```html
     <script src="aulas/antibioticos.js"></script>
     ```

Pronto! Ao recarregar o `index.html`, a nova aula já aparecerá automaticamente na tela inicial.
