// Confere o site montado: links internos, títulos, textos alternativos e segredos esquecidos.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
const paginas = readdirSync('dist').filter((f) => f.endsWith('.html')), titulos = new Set();
for (const f of paginas) {
  const h = readFileSync(`dist/${f}`, 'utf8');
  const t = /<title>([^<]+)/.exec(h)[1];
  assert(!titulos.has(t), `título repetido: ${t}`); titulos.add(t);
  assert.equal((h.match(/<h1/g) ?? []).length, 1, `${f}: precisa de um h1`);
  assert(!/<img(?![^>]*\salt)[^>]*>/.test(h), `${f}: imagem sem alt`);
  assert(!/sk-|AIza|api[_-]?key|emailjs|dify/i.test(h), `${f}: parece ter chave`);
  assert(!/[—–]/.test(h.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')), `${f}: travessão no texto`);
  for (const [, u] of h.matchAll(/(?:href|src)="(\/[^"#]*)"/g)) {
    const p = u === '/' ? 'dist/index.html' : `dist${u}`;
    assert(existsSync(p) || existsSync(`${p}.html`), `${f}: link quebrado ${u}`);
  }
}
console.log(`${paginas.length} páginas conferidas`);
