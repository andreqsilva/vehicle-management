import VehicleRepository from "../../repositories/vehicle.repository";
import { Prisma } from "@prisma/client";

describe('VehicleRepository constraints', () => {
    it('Should not allow duplicate plate', async () => {
        const data = {
            marca: 'BYD',
            placa: 'ABC124',
            ano: 2020,
            cor: 'Limão',
            preco: 150000
        };

        try {
            await VehicleRepository.create(data);
        } catch (error) {
            expect(error).toBeInstanceOf(Prisma.PrismaClientKnownRequestError);
            expect(error.code).toBe('P2002');
        }
    });
});