import { useState, useEffect } from 'react';
import { Edition } from '../types';
import {
  getEditionsByYear,
  getTotalEditionsForYear,
} from '../services/editionService';

interface UsePreviousEditionsReturn {
  editions: Edition[];
  totalCount: number;
  loading: boolean;
  error: Error | null;
  hasMore: boolean;
  loadMore: () => void;
}

export const usePreviousEditions = (
  year: number | 'all' | null,
  pageSize: number = 8,
): UsePreviousEditionsReturn => {
  const [editions, setEditions] = useState<Edition[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  // Load initial editions when year changes
  useEffect(() => {
    const loadInitialEditions = async () => {
      try {
        setLoading(true);
        setCurrentPage(0);

        const [allEditions, total] = await Promise.all([
          getEditionsByYear(year),
          getTotalEditionsForYear(year),
        ]);

        // Get first page (8 editions)
        const firstPage = allEditions.slice(0, pageSize);
        setEditions(firstPage);
        setTotalCount(total);
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error('Failed to load editions'),
        );
        setEditions([]);
        setTotalCount(0);
      } finally {
        setLoading(false);
      }
    };

    loadInitialEditions();
  }, [year, pageSize]);

  const loadMore = async () => {
    try {
      const allEditions = await getEditionsByYear(year);
      const nextPage = currentPage + 1;
      const startIndex = nextPage * pageSize;
      const endIndex = startIndex + pageSize;

      const newEditions = allEditions.slice(0, endIndex);
      setEditions(newEditions);
      setCurrentPage(nextPage);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Failed to load more editions'),
      );
    }
  };

  const hasMore = editions.length < totalCount;

  return {
    editions,
    totalCount,
    loading,
    error,
    hasMore,
    loadMore,
  };
};
