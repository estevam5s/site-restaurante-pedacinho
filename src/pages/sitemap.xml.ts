import type { APIRoute } from 'astro';
import { paginas } from '../guia';
export const GET: APIRoute = ({ site }) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/cardapio', '/historia', '/praia', '/reservas', '/grupos', '/cozinha', '/contato', '/guia', '/galeria', '/ano', ...paginas.map((p) => `/${p.rota}`), '/privacidade', '/termos', '/cookies', '/tratamento-de-dados', '/retencao'].map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
