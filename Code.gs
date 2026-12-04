const ABA = 'Itens';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Enxoval — Daniel e Duda')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function _sheet() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA);
}

function getItems() {
  const values = _sheet().getDataRange().getValues();
  const items = [];
  for (let i = 1; i < values.length; i++) {
    if (!values[i][0]) continue;
    items.push({
      row: i + 1,
      item: String(values[i][0]),
      area: String(values[i][1] || 'Outra'),
      status: String(values[i][2] || 'Falta'),
      detalhe: String(values[i][3] || ''),
      obs: String(values[i][4] || '')
    });
  }
  return items;
}

function toggleItem(row) {
  const sh = _sheet();
  const cell = sh.getRange(row, 3);
  const novo = (cell.getValue() === 'Já temos') ? 'Falta' : 'Já temos';
  cell.setValue(novo);
  return novo;
}

function addItem(item, area, detalhe) {
  const sh = _sheet();
  sh.appendRow([item, area || 'Outra', 'Falta', detalhe || '', '']);
  return sh.getLastRow();
}
