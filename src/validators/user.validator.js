import { z } from 'zod';

const userSchema = z.object({
    nome: z.string().min(3),
    email: z.email(),
    senha: z.string().min(3),
    role: z.enum(['USER', 'ADMIN']).optional()
});

export default userSchema;