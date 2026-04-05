import UserService from "../services/user.service.js";
import { success } from "../utils/helper.js";

const UserController = {
    async create(req, res, next) {
        try {
            const user = await UserService.create(req.body);
            success(res, user, { status: 201 });
        } catch (error) {
            next(error);
        }
    }
}

export default UserController;