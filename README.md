# Enxoval — Daniel e Duda

Checklist de enxoval da casa nova: a Duda abre o link no celular, marca os itens comprados e tudo grava na planilha Google.

## Como funciona

- **Banco de dados:** planilha Google "Enxoval — Daniel e Duda", aba `Itens` (colunas: Item, Área, Status, Detalhe, Observação). Status: `Já temos` ou `Falta`.
- **Site (a cara):** `index.html` publicado no **GitHub Pages** deste repositório — design azul, responsivo para celular e tablet, instalável na tela inicial (manifest + `icone.svg`).
- **API (a ponte):** Google Apps Script ligado à planilha (`Code.gs`), publicado como app da Web. O site chama a API para listar, marcar/desmarcar e adicionar itens, e ela grava na planilha. Endpoints: `?api=1&action=list`, `?api=1&action=toggle&row=N`, `?api=1&action=add&item=...&area=...&detalhe=...`.
- **Reserva:** sem o parâmetro `api`, o mesmo Apps Script serve a página simples `Index.html` (versão de emergência, mesmo endereço /exec).

## Estrutura da lista

- 28 itens iniciais marcados como "Já temos" (lista do caderno, dez/2026).
- Itens sugeridos como "Falta" por área: Cozinha, Mesa, Banheiro, Quarto, Churrasco e Limpeza.
- Roupa de cama: só comprar depois que o casal escolher a cama.
