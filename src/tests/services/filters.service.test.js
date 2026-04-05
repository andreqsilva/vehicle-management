import VehicleService from "../../services/vehicle.service.js";

describe('VehicleService filters', () => {
    it('Should return vehicles filtered by marca and cor', async () => {
        
        await VehicleService.findAll({ marca: 'Toyota', cor: 'Preto' }, 1)
            .then(vehicles => {
                expect(vehicles).toBeInstanceOf(Array);
                vehicles.forEach(vehicle => {
                    expect(vehicle.marca).toBe('Toyota');
                    expect(vehicle.cor).toBe('Preto');
                });
            });
    });
});
