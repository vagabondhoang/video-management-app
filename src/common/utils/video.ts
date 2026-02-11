import type { Author } from '../interfaces';

const parseResolution = (res: string): number => {
  const match = res.match(/\d+/);
  return match ? Number(match[0]) : 0;
};


export const buildCategoryMap = (categories: any[]) =>
  categories.reduce<Record<number, string>>((acc, c) => {
    acc[c.id] = c.name;
    return acc;
  }, {});

export const getHighestQualityFormat = (
  formats: Record<string, any>
): string => {
  const entries = Object.entries(formats);

  const best = entries.reduce((prev, curr) => {
    const [, prevVal] = prev;
    const [, currVal] = curr;

    if (currVal.size > prevVal.size) return curr;
    if (currVal.size < prevVal.size) return prev;

    const prevIdx = parseResolution(prevVal.res);
    const currIdx = parseResolution(currVal.res);

    return currIdx < prevIdx ? curr : prev;
  });

  const [name, format] = best;
  return `${name} ${format.res}`;
};

export const generateVideoId = (authors: Author[]) =>
  Math.max(0, ...authors.flatMap(a => a.videos.map(v => v.id))) + 1;
