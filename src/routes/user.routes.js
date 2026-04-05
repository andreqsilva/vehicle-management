import { Router } from "express";
import UserController from "../controllers/user.controller.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const routes = Router();

routes.post('/', roleMiddleware('ADMIN'), UserController.create);

export default routes;