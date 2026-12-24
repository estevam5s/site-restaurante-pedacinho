import { createHash } from 'node:crypto';

/*
 * Reservas do site: age como cliente MCP do sistema de funcionários, onde a equipe confirma as mesas.
 *   GET  /api/reservas?data=AAAA-MM-DD&pessoas=2   horários com lugar
 *   POST /api/reservas {acao: 'pedir' | 'consultar' | 'cancelar', ...}
 * A chave (RESERVAS_API_KEY) só serve para as quatro ferramentas públicas e nunca chega ao navegador.
 */
const FERRAMENTA = { pedir: 'reservas_pedir', consultar: 'reservas_consultar', cancelar: 'reservas_cancelar' };
const CAMPOS = { pedir: ['nome', 'telefone', 'email', 'data', 'hora', 'pessoas', 'area', 'ocasiao', 'observacoes'], consultar: ['codigo', 'telefone_final'], cancelar: ['codigo', 'telefone_final'] };
const FORA = 'As reservas pelo site estão fora do ar agora. Ligue para (48) 3237-7280 ou use o WhatsApp.';

async function mcp(name, args) {
  const r = await fetch(process.env.RESERVAS_MCP_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESERVAS_API_KEY}`, 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }),
    signal: AbortSignal.timeout(15000),
  });
  const j = await r.json().catch(() => null);
  if (r.status === 429) return { status: 429, corpo: { erro: 'Muitos pedidos seguidos. Espere alguns minutos ou ligue para o restaurante.' } };
  if (!j?.result) { console.error('mcp', name, r.status, j?.error?.message); return { status: 502, corpo: { erro: FORA } }; }
  if (!j.result.isError) return { status: 200, corpo: j.result.structuredContent };
  const erro = j.result.content?.[0]?.text || FORA;
  return { status: /limite|muitas/i.test(erro) ? 429 : 400, corpo: { erro } };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.RESERVAS_MCP_URL || !process.env.RESERVAS_API_KEY) return res.status(503).json({ erro: FORA });
  // o endereço vira um código que muda todo dia: serve só para limitar abuso
  const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const visitante = createHash('sha256').update(`${new Date().toISOString().slice(0, 10)}|${ip}|${process.env.RESERVAS_API_KEY}`).digest('hex').slice(0, 24);
  try {
    if (req.method === 'GET') {
      const args = { visitante };
      if (/^\d{4}-\d{2}-\d{2}$/.test(req.query.data || '')) args.data = req.query.data;
      if (/^\d{1,3}$/.test(req.query.pessoas || '')) args.pessoas = Number(req.query.pessoas);
      const r = await mcp('reservas_disponibilidade', args);
      return res.status(r.status).json(r.corpo);
    }
    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ erro: 'Método não aceito.' }); }
    // só o próprio site envia formulários
    if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return res.status(403).json({ erro: 'Pedido recusado.' });
    const b = req.body && typeof req.body === 'object' ? req.body : {};
    if (!Object.hasOwn(FERRAMENTA, String(b.acao))) return res.status(400).json({ erro: 'Pedido inválido.' });
    if (b.site) return res.status(400).json({ erro: 'Pedido recusado.' }); // campo invisível: só robô preenche
    const args = { visitante };
    for (const k of CAMPOS[b.acao]) if (b[k] !== undefined && b[k] !== '') args[k] = k === 'pessoas' ? Number(b[k]) : String(b[k]).slice(0, 500);
    const r = await mcp(FERRAMENTA[b.acao], args);
    return res.status(r.status).json(r.corpo);
  } catch (e) {
    console.error('reservas', e?.name);
    return res.status(504).json({ erro: pedindo(req) ? 'A resposta demorou. Consulte com a equipe antes de pedir de novo: (48) 3237-7280.' : FORA });
  }
}
const pedindo = (req) => req.method === 'POST' && req.body?.acao === 'pedir';
