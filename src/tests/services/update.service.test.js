import VehicleService from "../../services/vehicle.service.js";

describe('VehicleService update', () => {
    it('Should throw an error when trying to patch a non-existent vehicle', async () => {
        const id = 777;
        const data = {
            marca: 'BYD',
            cor: 'Limão',
        };

        await expect(VehicleService.patchUpdate(id, data))
            .rejects.toMatchObject({
                message: 'Vehicle not found',
                status: 404,
                code: 'NOT_FOUND'
            });
    });

    it('Should throw an error when trying to put a non-existent vehicle', async () => {
        const id = 777;
        const data = {
            marca: 'BYD',
            placa: 'DDD124',
            ano: 2020,
            cor: 'Limão',
            preco: 10000
        };

        await expect(VehicleService.putUpdate(id, data))
            .rejects.toMatchObject({
                message: 'Vehicle not found',
                status: 404,
                code: 'NOT_FOUND'
            });
    });

    it('Should throw an error when trying to patch a vehicle with invalid data', async () => {
        const id = 777;
        const data = {
            marca: 'BYD',
            cor: 123
        };

        await expect(VehicleService.patchUpdate(id, data))
            .rejects.toMatchObject({
                message: 'Invalid vehicle data',
                status: 400,
                code: 'BAD_REQUEST'
            });
    });

    it('Should throw an error when trying to put a vehicle with invalid data', async () => {
        const id = 777;
        const data = {
            marca: 'BYD',
            placa: 'DDD124',
            ano: 2020,
            cor: 123,
            preco: 10000
        };

        await expect(VehicleService.putUpdate(id, data))
            .rejects.toMatchObject({
                message: 'Invalid vehicle data',
                status: 400,
                code: 'BAD_REQUEST'
            });
    });
});