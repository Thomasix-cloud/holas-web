import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const meta = {
  title: z.string(),
  /** Popis pro vyhledávače a sdílení, nejvýše asi 160 znaků. */
  description: z.string().max(170),
};

/** Stránky služeb. Soubor se jmenuje podle klíče služby v src/i18n/routes.ts. */
const services = defineCollection({
  // Identifikátor drží velikost písmen názvu souboru, aby odpovídal klíči služby (utilityModels).
  loader: glob({ base: './src/content/services', pattern: '**/*.md', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    ...meta,
    lead: z.string(),
    protection: z.object({ value: z.string(), note: z.string() }),
    law: z.string(),
    example: z.string(),
    tasks: z.array(z.string()).min(3),
  }),
});

/** Souvislé stránky: O nás, zpracování osobních údajů. */
const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: z.object({
    ...meta,
    lead: z.string().optional(),
    /** Návrh čekající na schválení kanceláří; v náhledu se zobrazí upozornění. */
    draft: z.boolean().default(false),
    timeline: z.array(z.object({ year: z.string(), text: z.string() })).optional(),
    person: z
      .object({
        name: z.string(),
        role: z.string(),
        details: z.array(z.object({ term: z.string(), value: z.string() })),
      })
      .optional(),
    credentials: z.array(z.object({ title: z.string(), text: z.string().optional() })).optional(),
  }),
});

/** Krátké texty sekcí homepage, jeden soubor na jazyk. */
const home = defineCollection({
  loader: glob({ base: './src/content/home', pattern: '*.yaml' }),
  schema: z.object({
    ...meta,
    hero: z.object({ eyebrow: z.string(), title: z.string(), lead: z.string(), secondary: z.string() }),
    facts: z.object({ title: z.string(), items: z.array(z.object({ title: z.string(), text: z.string() })) }),
    services: z.object({
      title: z.string(),
      lead: z.string(),
      items: z.array(
        z.object({
          key: z.enum(['patents', 'trademarks', 'utilityModels', 'designs']),
          text: z.string(),
          protection: z.string(),
        }),
      ),
    }),
    office: z.object({
      title: z.string(),
      text: z.string(),
      link: z.string(),
      timeline: z.array(z.object({ year: z.string(), text: z.string() })),
    }),
    cta: z.object({ title: z.string(), text: z.string(), note: z.string() }),
  }),
});

export const collections = { services, pages, home };
