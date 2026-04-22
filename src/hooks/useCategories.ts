import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '../api/dummyjson';

export const useCategories = () =>
  useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: Infinity,
    gcTime: Infinity,
  });
