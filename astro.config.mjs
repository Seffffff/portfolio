// @ts-check
import { defineConfig } from 'astro/config';
import { SITE } from './src/site.config.ts';

/**
 * Notes to self in markdown (<!-- like this -->) used to end up in the public
 * page source. This drops them from the built HTML; they stay in the .md files.
 */
const stripComments = () => (tree) => {
  const walk = (node) => {
    node.children?.forEach((child, i, siblings) => {
      if (child.type === 'html' && child.value.includes('<!--')) {
        child.value = child.value.replace(/<!--[\s\S]*?-->/g, '');
        // "a record <!-- note -->, a live" should not leave a gap before the comma
        const [before, after] = [siblings[i - 1], siblings[i + 1]];
        if (!child.value && before?.type === 'text' && /^[;,.\])]/.test(after?.value ?? '')) {
          before.value = before.value.trimEnd();
        }
      }
      walk(child);
    });
  };
  walk(tree);
};

/**
 * The writings pages live in src/writings instead of src/pages so they only
 * become real URLs in `npm run dev`, or once SITE.writingsPublic is true.
 */
const writings = {
  name: 'writings-pages',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev' && !SITE.writingsPublic) return;
      injectRoute({ pattern: '/writings', entrypoint: './src/writings/index.astro' });
      injectRoute({ pattern: '/writings/[slug]', entrypoint: './src/writings/[slug].astro' });
    },
  },
};

export default defineConfig({
  site: SITE.url,
  integrations: [writings],
  markdown: { remarkPlugins: [stripComments] },
});
