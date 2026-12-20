# Escritório Virtual JM Imports

Painel pessoal de trabalho da JM Imports, em HTML, CSS e JavaScript puros.
Sem login, sem banco de dados e sem chave de API. Os dados editados ficam
salvos no navegador do celular ou computador de quem usa.

## Salas

- Estúdio de Vídeo — Peter Parker
- Gerador de Posts e Carrosséis — Wanda Maximoff
- Vendas e Atendimento — Natasha Romanoff e Clint Barton
- Estoque e Produtos — Bruce Banner
- Anúncios e Divulgação — Tony Stark e Thor
- Parcerias Academias — Steve Rogers

Alfred coordena o escritório e atualiza `dados/tendencias.json` na pesquisa
diária das 9h. O site lê esse arquivo ao abrir e mescla com os dados locais,
sem apagar edições feitas no aparelho.

## Guia curto

### Adicionar uma sala
1. Abra `js/config.js`.
2. Copie um bloco inteiro de sala dentro de `salas`.
3. Troque `id`, `nome`, `agente`, `descricao` e `icone`.
4. Salve e publique. Salas novas usam lista simples de tarefas.

### Trocar o logo
1. Prepare a nova imagem quadrada.
2. Substitua `assets/logo.svg` e `assets/icon.svg`, mantendo os nomes.
3. Se usar outro nome, troque a linha `logo` em `js/config.js`.
4. Salve e publique.

### Fazer backup
1. No site, toque em **Backup**.
2. Toque em **Exportar backup** e guarde o arquivo JSON.
3. Para restaurar, toque em **Importar backup** e escolha o arquivo.
4. Faça backup antes de trocar de celular ou limpar o navegador.

## Estrutura

- `index.html` — página principal
- `css/` — visual
- `js/config.js` — nomes, textos, cores, salas e produtos
- `js/app.js` — funcionamento do painel
- `assets/` — logo e ícones
- `dados/tendencias.json` — tendências atualizadas pelo Alfred
