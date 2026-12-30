// Últimos textos do blog do restaurante, lidos quando o site é montado. Sem resposta, vale a reserva.
import { casa } from './casa';
export interface Post { titulo: string; link: string; resumo: string; iso: string; data: string }
const reserva: Post[] = [
  ['A pesca da tainha no Pântano do Sul', 'a-pesca-da-tainha-no-pantano-do-sul', 'O inverno, o cardume e a vila puxando a rede.'],
  ['A reconstrução depois do incêndio', 'a-historia-da-reconstrucao', 'Como a comunidade pôs a casa de pé outra vez.'],
  ['O naufrágio do Pântano do Sul', 'desvendando-o-naufragio-de-pantano-do-sul', 'Uma história que o mar ainda guarda.'],
].map(([titulo, rota, resumo]) => ({ titulo, link: `${casa.blog}/${rota}`, resumo, iso: '', data: 'No blog' }));
const limpa = (t = '') => t.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/\s*[—–]\s*/g, ', ').trim();
export async function ultimos(n: number): Promise<Post[]> {
  try {
    const x = await (await fetch(`${casa.blog}/rss.xml`, { signal: AbortSignal.timeout(8000) })).text();
    const campo = (i: string, c: string) => limpa(new RegExp(`<${c}>([\\s\\S]*?)</${c}>`).exec(i)?.[1]);
    const lista = [...x.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, i]) => {
      const d = new Date(campo(i, 'pubDate'));
      return { titulo: campo(i, 'title'), link: campo(i, 'link'), resumo: campo(i, 'description'), iso: d.toISOString().slice(0, 10), data: d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' }) };
    }).filter((p) => p.titulo && p.link.startsWith(casa.blog));
    return lista.length >= n ? lista.slice(0, n) : reserva.slice(0, n);
  } catch { return reserva.slice(0, n); }
}
