import { Router } from "express";
import AuthController from "../controllers/auth.controller.js";

const routes = new Router();

routes.post('/', AuthController.login);

export default routes;