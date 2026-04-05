import { Router } from 'express';
import VehicleController from '../controllers/vehicle.controller.js';
import roleMiddleware from '../middlewares/role.middleware.js';

const routes = Router();

routes.get('/', VehicleController.findAll);
routes.get('/:id', VehicleController.findById);
routes.get('/relatorios/por-marca', VehicleController.relatorio);
routes.post('/', roleMiddleware('ADMIN'), VehicleController.create);
routes.delete('/:id', roleMiddleware('ADMIN'), VehicleController.delete);
routes.patch('/:id', roleMiddleware('ADMIN'), VehicleController.patchUpdate);
routes.put('/:id', roleMiddleware('ADMIN'), VehicleController.putUpdate);


export default routes;