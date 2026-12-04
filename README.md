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

## Aba Recomendações

O site tem duas abas no topo: **Checklist** (a lista do enxoval, a padrão) e **Recomendações**.

- A aba Recomendações lê o arquivo `achados.json` deste repositório e mostra um cartão por achado, do mais novo para o mais antigo: nome do produto, preço em destaque, selo da loja, data e o botão **Ver na loja**, que abre o anúncio em nova aba.
- Quem alimenta o `achados.json` é o **Muzi**: quando ele pesquisa preços de algum item para o casal (nas lojas logadas do Daniel e no catálogo), ele publica os melhores achados nesse arquivo, no formato `{"achados":[{"produto","loja","lojaNome","preco","link","data","nota"}]}` — `loja` é `ml`, `shopee`, `aliexpress`, `amazon` ou `outra`; `preco` é texto pronto (ex.: `R$ 113,07`); `data` é `AAAA-MM-DD`; `nota` é um comentário curto e opcional.
- Os selos das lojas ficam em `logos/<loja>.svg` — plaquinhas simples com a cor e o nome de cada loja (Mercado Livre, Shopee, AliExpress, Amazon e um genérico "Loja").
- Comprar continua sendo decisão do casal: a aba só mostra preço e link, nada é comprado automaticamente.
