import { z } from 'zod';

export const personalSchema = z.object({
  phone: z
    .string({ error: 'Введите телефон в формате 0XXX XXX XXX' })
    .regex(/^0\d{3} \d{3} \d{3}$/, 'Введите телефон в формате 0XXX XXX XXX'),
  firstName: z.string().min(1, 'Имя обязательно'),
  lastName: z.string().min(1, 'Фамилия обязательна'),
  gender: z.enum(['male', 'female'], { error: 'Выберите пол' }),
});

export type PersonalData = z.infer<typeof personalSchema>;
