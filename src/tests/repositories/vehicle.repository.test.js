import VehicleRepository from "../../repositories/vehicle.repository";

describe('VehicleRepository filter', () => {
    it('Should return vehicles filtered by marca and cor', async () => {
        await VehicleRepository.findAll({ marca: 'Toyota', cor: 'Preto' }, 1)
            .then(vehicles => {
                expect(vehicles).toBeInstanceOf(Array);
                vehicles.forEach(vehicle => {
                    expect(vehicle.marca).toBe('Toyota');
                    expect(vehicle.cor).toBe('Preto');
                });
            });
    });
});