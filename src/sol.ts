// Sol e lua calculados aqui mesmo (fórmula da NOAA), sem consultar serviço de fora. Erro de um ou dois minutos.
const LAT = -27.7825, LON = -48.5078, FUSO = -3, g = Math.PI / 180;

/** Hora do nascer e do pôr do sol no Pântano do Sul, em minutos desde a meia-noite. */
export function sol(ano: number, mes: number, dia: number) {
  const n = Math.round((Date.UTC(ano, mes - 1, dia) - Date.UTC(ano, 0, 1)) / 864e5) + 1;
  const y = ((2 * Math.PI) / 365) * (n - 1 + 0.25);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(y) - 0.032077 * Math.sin(y) - 0.014615 * Math.cos(2 * y) - 0.040849 * Math.sin(2 * y));
  const d = 0.006918 - 0.399912 * Math.cos(y) + 0.070257 * Math.sin(y) - 0.006758 * Math.cos(2 * y) + 0.000907 * Math.sin(2 * y) - 0.002697 * Math.cos(3 * y) + 0.00148 * Math.sin(3 * y);
  const h = Math.acos(Math.cos(90.833 * g) / (Math.cos(LAT * g) * Math.cos(d)) - Math.tan(LAT * g) * Math.tan(d)) / g;
  const meio = 720 - 4 * LON - eq + FUSO * 60;
  return { nasce: Math.round(meio - 4 * h), poe: Math.round(meio + 4 * h) };
}
export const hora = (m: number) => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`;

const FASES = ['Lua nova', 'Lua crescente', 'Quarto crescente', 'Quase cheia', 'Lua cheia', 'Lua minguante', 'Quarto minguante', 'Fim da minguante'];
export function lua(quando: number) {
  const idade = ((((quando - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588) + 29.530588) % 29.530588;
  return FASES[Math.floor((idade / 29.530588) * 8 + 0.5) % 8];
}

/** Data de Florianópolis, e não a do aparelho de quem abre. */
export function agora() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, Number(x.value)]));
  return { ano: p.year, mes: p.month, dia: p.day, min: p.hour * 60 + p.minute };
}
