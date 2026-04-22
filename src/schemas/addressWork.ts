import { z } from 'zod';

export const addressWorkSchema = z.object({
  workplace: z.string().min(1, 'Выберите место работы'),
  address: z.string().min(1, 'Адрес обязателен'),
});

export type AddressWorkData = z.infer<typeof addressWorkSchema>;
