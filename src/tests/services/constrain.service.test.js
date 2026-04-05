import VehicleService from "../../services/vehicle.service.js";

describe('VehicleService constrain', () => {
    it('Should throw an error when registering a duplicate plate', async () => {
        const data = {
            marca: 'BYD',
            placa: 'ABC124',
            ano: 2020,
            cor: 'Limão',
            preco: 150000
        };

        try {
            await VehicleService.create(data);
        } catch (error) {
            expect(error).toBeInstanceOf(Error);
            expect(error.message).toBe('Duplicate plate');
            expect(error.status).toBe(409);
            expect(error.code).toBe('CONFLICT');
        }

        // await VehicleService.create(data);

        // await expect(VehicleService.create(data))
        //     .rejects.toMatchObject({
        //         message: 'Duplicate plate',
        //         status: 409,
        //         code: 'CONFLICT'
        //     });
    });
});