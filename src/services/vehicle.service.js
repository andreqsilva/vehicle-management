import VehicleRepository from "../repositories/vehicle.repository.js";
import { getCurrency } from "../clients/currency.js";
import { vehicleSchema, updateVehicleSchema } from "../validators/vehicle.validator.js";

const VehicleService = {
    findAll(query, page) {
        let filters = {};

        filters.marca = query.marca ? query.marca : undefined;
        filters.ano = query.ano ? parseInt(query.ano) : undefined;
        filters.cor = query.cor ? query.cor : undefined;
        
        filters.preco = {};
        filters.preco.gte = query.valorMinimo ? Number(query.valorMinimo) : undefined;
        filters.preco.lte = query.valorMaximo ? Number(query.valorMaximo) : undefined;

        return VehicleRepository.findAll(filters, page);
    },
    
    async findById(id) {
        try {
            return await VehicleRepository.findById(parseInt(id));
        } catch (error) {
            if (error.code === 'P2025') {
                const err = new Error('Vehicle not found');
                err.status = 404;
                err.code = 'NOT_FOUND';
                throw err;
            }
        }
    },
    
    async create(data) {
        const parsed = vehicleSchema.safeParse(data);

        if (!parsed.success) {
            const error = new Error('Invalid vehicle data');
            error.status = 400;
            error.code = 'BAD_REQUEST';
            throw error;
        }
        
        const currency = await getCurrency();
        const usdPrice = parsed.data.preco / currency; 

        try {
            return await VehicleRepository.create({
                ...parsed.data,
                preco: usdPrice
            });
        } catch (error) {
            if (error.code === 'P2002') {
                const err = new Error('Duplicate plate');
                err.status = 409;
                err.code = 'CONFLICT';
                throw err;
            }

            throw error;
        }
    },
    
    async patchUpdate(id, data) {
        const parsed = updateVehicleSchema.safeParse(data);

        if (!parsed.success) {
            const error = new Error('Invalid vehicle data');
            error.status = 400;
            error.code = 'BAD_REQUEST';
            throw error;
        }

        try {
            return await VehicleRepository.update(
                parseInt(id),
                parsed.data
            );

        } catch (error) {
            if (error.code === 'P2025') {
                const err = new Error('Vehicle not found');
                err.status = 404;
                err.code = 'NOT_FOUND';
                throw err;
            }

            if (error.code === 'P2002') {
                const err = new Error('Duplicate plate');
                err.status = 409;
                err.code = 'CONFLICT';
                throw err;
            }

            throw error;
        }
    },

    async putUpdate(id, data) {
        const parsed = vehicleSchema.safeParse(data);

        if (!parsed.success) {
            const error = new Error('Invalid vehicle data');
            error.status = 400;
            error.code = 'BAD_REQUEST';
            throw error;
        }

        try {
            return await VehicleRepository.update(
                parseInt(id),
                parsed.data
            );
        } catch (error) {
            if (error.code === 'P2025') {
                const err = new Error('Vehicle not found');
                err.status = 404;
                err.code = 'NOT_FOUND';
                throw err;
            }

            if (error.code === 'P2002') {
                const err = new Error('Duplicate plate');
                err.status = 409;
                err.code = 'CONFLICT';
                throw err;
            }

            throw error;
        }
    },

    async delete(id) {
        try {
            return await VehicleRepository.delete(parseInt(id));
        } catch (error) {
            if (error.code === 'P2025') {
                const err = new Error('Vehicle not found');
                err.status = 404;
                err.code = 'NOT_FOUND';
                throw err;
            } 
            throw error;
        }
    },

    relatorio() {
        return VehicleRepository.relatorio();
    }
}

export default VehicleService;