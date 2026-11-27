// 10x Academy · recebe o formulário do site e grava uma linha na planilha
// Planilha: "10x Academy · Contatos do site"
const SHEET_ID = '15O0YVE5BcEFXEQFaNIQ2PPOsvsJI8RCnLFAYEG1_cjA';
const CAMPOS = ['nome', 'cargo', 'empresa', 'email', 'whatsapp', 'pessoas', 'desafio'];
const OBRIGATORIOS = ['nome', 'cargo', 'empresa', 'email', 'whatsapp', 'pessoas'];
const LIMITE_POR_MINUTO = 20;
const CABECALHO = ['Data e hora', 'Nome', 'Cargo', 'Empresa', 'E-mail corporativo', 'WhatsApp', 'Quantas pessoas', 'O que mais trava o crescimento', 'Página de origem'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  const linha = [new Date()].concat(CAMPOS.map(function (c) { return limpar(p[c]); }), [limpar(p.origem)]);

  // Freio contra enxurrada de envios
  const cache = CacheService.getScriptCache();
  const chave = 'n' + Math.floor(Date.now() / 60000);
  const n = Number(cache.get(chave) || 0) + 1;
  cache.put(chave, String(n), 120);
  if (n > LIMITE_POR_MINUTO) return resposta({ ok: false, erro: 'limite' });

  const planilha = SpreadsheetApp.openById(SHEET_ID);

  // Armadilha para robôs: vai para a aba "Suspeitos" em vez de ser descartado
  if (p.site_url) {
    gravar(planilha, 'Suspeitos', linha.concat([limpar(p.site_url)]));
    return resposta({ ok: true });
  }

  for (var i = 0; i < OBRIGATORIOS.length; i++) {
    if (!String(p[OBRIGATORIOS[i]] || '').trim()) return resposta({ ok: false, erro: 'campos' });
  }

  gravar(planilha, null, linha);
  avisar(p);
  return resposta({ ok: true });
}

function gravar(planilha, nomeAba, linha) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var aba = nomeAba ? (planilha.getSheetByName(nomeAba) || planilha.insertSheet(nomeAba)) : planilha.getSheets()[0];
    if (aba.getLastRow() === 0) { aba.appendRow(CABECALHO); aba.setFrozenRows(1); aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold'); }
    aba.appendRow(linha);
  } finally {
    lock.releaseLock();
  }
}

// E-mail para o dono da planilha a cada inscrição (alerta e cópia de segurança)
function avisar(p) {
  try {
    var corpo = CAMPOS.map(function (c) { return c + ': ' + String(p[c] || ''); }).join('\n');
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Novo contato no site da 10x: ' + String(p.empresa || p.nome || ''), corpo);
  } catch (err) {}
}

// Limita o tamanho e impede que um texto vire fórmula na planilha
function limpar(v) {
  var s = String(v == null ? '' : v).slice(0, 1000).trim();
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
