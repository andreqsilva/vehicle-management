import VehicleService from "../services/vehicle.service.js";
import { success } from "../utils/helper.js";

const VehicleController = {
    async findAll(req, res, next) {
        try {
            const query = req.query;
            const page = parseInt(query.page) || 1;
            const vehicles = await VehicleService.findAll(query, page);
            success(res, vehicles, {
                meta: { total: vehicles.length }
            });
        } catch (error) {
            next(error);
        }
    },

    async findById(req, res, next) {
        try {
            const id = req.params.id;
            const vehicle = await VehicleService.findById(id);
            success(res, vehicle, { status: 200 });
        } catch (error) {
            next(error);
        }
    },

    async create(req, res, next) {
        try {
            const vehicle = await VehicleService.create(req.body);
            success(res, vehicle, { status: 201 });
        } catch (error) {
            next(error);
        }
    },

    async patchUpdate(req, res, next) {
        try {
            const id = req.params.id;
            const vehicle = await VehicleService.patchUpdate(id, req.body);
            success(res, vehicle, { status: 200 });
        } catch (error) {
            next(error);
        }
    },

    async putUpdate(req, res, next) {
        try {
            const id = req.params.id;
            const vehicle = await VehicleService.putUpdate(id, req.body);
            success(res, vehicle, { status: 200 });
        } catch (error) {
            next(error);
        }
    },

    async delete(req, res, next) {
        try {
            const id = req.params.id;
            const vehicle = await VehicleService.delete(id);
            res.sendStatus(204);
        } catch (error) {
            next(error);
        }
    },

    async relatorio(req, res, next) {
        try {
            const relatorio = await VehicleService.relatorio();
            success(res, relatorio, { status:200 });
        } catch (error) {
            next(error);
        }
    }
};

export default VehicleController;