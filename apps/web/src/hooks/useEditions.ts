import { useState, useEffect } from 'react';
import { Edition, HeroContent } from '../types';
import {
  getLatestEdition,
  getPreviousEditions,
} from '../services/editionService';

interface UseEditionsReturn {
  latestEdition: HeroContent | null;
  previousEditions: Edition[];
  loading: boolean;
  error: Error | null;
}

export const useEditions = (): UseEditionsReturn => {
  const [latestEdition, setLatestEdition] = useState<HeroContent | null>(null);
  const [previousEditions, setPreviousEditions] = useState<Edition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadEditions = async () => {
      try {
        setLoading(true);
        const [latest, previous] = await Promise.all([
          getLatestEdition(),
          getPreviousEditions(3),
        ]);

        setLatestEdition(latest);
        setPreviousEditions(previous);
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error('Failed to load editions'),
        );
      } finally {
        setLoading(false);
      }
    };

    loadEditions();
  }, []);

  return { latestEdition, previousEditions, loading, error };
};
