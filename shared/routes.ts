import { z } from 'zod';
import { insertDataPointSchema, DataPoint } from './schema';

export const errorSchemas = {
  internal: z.object({ message: z.string() }),
};

export const api = {
  data: {
    list: {
      method: 'GET' as const,
      path: '/api/data',
      input: z.object({
        endYear: z.string().optional(),
        topic: z.string().optional(),
        sector: z.string().optional(),
        region: z.string().optional(),
        pest: z.string().optional(),
        source: z.string().optional(),
        swot: z.string().optional(),
        country: z.string().optional(),
        city: z.string().optional(),
        limit: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof DataPoint.$inferSelect>()),
      },
    },
    filterOptions: {
      method: 'GET' as const,
      path: '/api/filters',
      responses: {
        200: z.object({
          endYears: z.array(z.string().nullable()),
          topic: z.array(z.string().nullable()),
          sectors: z.array(z.string().nullable()),
          regions: z.array(z.string().nullable()),
          pests: z.array(z.string().nullable()),
          sources: z.array(z.string().nullable()),
          countries: z.array(z.string().nullable()),
        })
      }
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
