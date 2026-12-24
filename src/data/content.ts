import { getCollection } from 'astro:content';
import { SITE } from '../site.config';

// True in `npm run dev`, false in the public build.
export const PREVIEW = import.meta.env.DEV;
export const SHOW_WRITINGS = PREVIEW || SITE.writingsPublic;

export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order
  );

export const getWork = async () =>
  (await getCollection('work', ({ id, data }) => id !== '_template' && (PREVIEW || !data.draft))).sort(
    (a, b) => a.data.order - b.data.order
  );
