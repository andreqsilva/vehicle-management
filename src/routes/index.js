import { Router } from 'express';
import authMiddleware from '../middlewares/auth.middleware.js';
import vehicleRoutes from './vehicle.routes.js';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';

const routes = Router();

routes.use('/login', authRoutes);
routes.use('/user', authMiddleware, userRoutes);
routes.use('/veiculos', authMiddleware, vehicleRoutes);

export default routes;