import { defineConfig } from 'astro/config';

// Static output, no islands, CSS inlined into the document. One request for the
// page, one per font, and nothing else leaves the machine.
export default defineConfig({
  site: 'https://www.cargopete.com',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
  markdown: {
    // Built from the brick tokens, since every stock theme spends blue.
    shikiConfig: {
      theme: {
        name: 'brick',
        type: 'dark',
        colors: { 'editor.background': 'var(--bg-code)', 'editor.foreground': 'var(--text)' },
        tokenColors: [
          { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: 'var(--text-muted)', fontStyle: 'italic' } },
          { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.operator.new'], settings: { foreground: 'var(--gold)' } },
          { scope: ['string', 'string.quoted', 'markup.inline.raw'], settings: { foreground: 'var(--ok)' } },
          { scope: ['constant.numeric', 'constant.language', 'constant.character', 'support.constant'], settings: { foreground: 'var(--warn)' } },
          { scope: ['entity.name.function', 'support.function', 'entity.name.type', 'support.type', 'entity.name.class'], settings: { foreground: 'var(--accent-ink)' } },
          { scope: ['variable', 'punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: 'var(--text)' } },
        ],
      },
    },
  },
});
