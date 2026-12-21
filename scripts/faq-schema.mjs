/*
 * Données structurées FAQPage (schema.org), appelé par build-home.mjs.
 *
 * Pour chaque page .html qui contient le bloc
 *   <script type="application/ld+json" data-faq-schema>…</script>
 * dans son en-tête, le bloc est réécrit à partir des questions visibles de la
 * page (.acc-item : .acc-title pour la question, .acc-body pour la réponse).
 * Le balisage reste ainsi identique au texte affiché, comme Google l'exige.
 * Pour l'ajouter à une page : coller le bloc vide dans <head> et relancer
 * npm run build:home.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BLOCK = /( *)<script type="application\/ld\+json" data-faq-schema>[\s\S]*?<\/script>/;
const ITEM = /<div class="acc-item"[^>]*>[\s\S]*?<span class="acc-title">([\s\S]*?)<\/span>[\s\S]*?<div class="acc-body">([\s\S]*?)<\/div><\/div><\/div>/g;

const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': '\u00a0' };
const text = (html) =>
  html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, (e) => ENTITIES[e] ?? e).replace(/\s+/g, ' ').replace(/ ([.,;:!?)’])/g, '$1').trim();

export function buildFaqSchemas(root) {
  for (const file of readdirSync(root).filter((f) => f.endsWith('.html'))) {
    const html = readFileSync(join(root, file), 'utf8');
    const m = BLOCK.exec(html);
    if (!m) continue;
    const entities = [...html.matchAll(ITEM)].map(([, q, a]) => ({
      '@type': 'Question',
      name: text(q),
      acceptedAnswer: { '@type': 'Answer', text: text(a) },
    }));
    if (!entities.length) throw new Error(`${file} : bloc data-faq-schema sans questions visibles (.acc-item)`);
    const json = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: entities }, null, 2)
      .split('\n').map((l) => `${m[1]}  ${l}`).join('\n');
    const out = html.replace(BLOCK, `${m[1]}<script type="application/ld+json" data-faq-schema>\n${json}\n${m[1]}</script>`);
    if (out !== html) writeFileSync(join(root, file), out);
    console.log(`${file} : FAQPage, ${entities.length} questions`);
  }
}
