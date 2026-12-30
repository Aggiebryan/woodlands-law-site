import { useSearchParams } from 'react-router-dom';

export const pageHref = (page: number) => page > 1 ? `?page=${page}` : '?';
export function usePageNumber(): number {
  const page = Number(useSearchParams()[0].get('page'));
  return Number.isInteger(page) && page > 0 ? page : 1;
}
