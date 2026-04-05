import AuthService from "../services/auth.service.js";
import { success } from "../utils/helper.js";

const AuthController = {
    async login(req, res, next) {
        try {
            const { email, senha } = req.body;
            const user = await AuthService.login(email, senha);
            success(res, user, { status:200 });
        } catch (error) {
            next(error);
        }
    }
}

export default AuthController;