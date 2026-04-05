import { z } from 'zod';

const vehicleSchema = z.object({
    marca: z.string().min(2),
    placa: z.string().min(6),
    ano: z.number().int().min(1886).max(new Date().getFullYear()),
    cor: z.string().min(3),
    preco: z.number().positive()
});

const updateVehicleSchema = z.object({
    marca: z.string().min(2).optional(),
    placa: z.string().min(6).optional(),
    ano: z.number().int().min(1886).max(new Date().getFullYear()).optional(),
    cor: z.string().min(3).optional(),
    preco: z.number().positive().optional()
});

export { vehicleSchema, updateVehicleSchema };