import data from '@/public/data/content.json';
import type { Content } from '../types';

export const content = data as unknown as Content;
export const isTrack = (v: unknown): v is string => content.tracks.some((t) => t.id === v);
export const minutesOf = (slug: string) => (Object.hasOwn(content.articles, slug) ? content.articles[slug].minutes : null);
