# Enxoval — Daniel e Duda

Checklist de enxoval da casa nova: a Duda abre o link no celular, marca os itens comprados e tudo grava na planilha Google.

## Como funciona

- **Banco de dados:** planilha Google "Enxoval — Daniel e Duda", aba `Itens` (colunas: Item, Área, Status, Detalhe, Observação). Status: `Já temos` ou `Falta`.
- **Sistema:** Google Apps Script ligado à planilha (`Code.gs` + `Index.html`), publicado como app da Web. A página lê os itens, marca/desmarca com um toque e adiciona itens novos — tudo gravando na planilha.
- **Código-fonte:** guardado neste repositório como referência/backup. A versão que roda é a que está colada no Apps Script da planilha.

## Estrutura da lista

- 28 itens iniciais marcados como "Já temos" (lista do caderno, dez/2026).
- Itens sugeridos como "Falta" por área: Cozinha, Mesa, Banheiro, Quarto, Churrasco e Limpeza.
- Roupa de cama: só comprar depois que o casal escolher a cama.
