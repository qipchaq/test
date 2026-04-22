import { z } from 'zod';

export const loanSchema = z.object({
  amount: z.number().int().min(200).max(1000).multipleOf(100),
  term: z.number().int().min(10).max(30),
});

export type LoanData = z.infer<typeof loanSchema>;
