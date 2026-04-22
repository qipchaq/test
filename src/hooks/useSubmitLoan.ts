import { useMutation } from '@tanstack/react-query';
import { postLoan } from '../api/dummyjson';

export const useSubmitLoan = () => useMutation({ mutationFn: postLoan });
