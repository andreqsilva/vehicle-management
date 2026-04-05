import UserRepository from "../repositories/user.repository.js";
import userSchema from "../validators/user.validator.js";
import bcrypt from "bcrypt";

const UserService = {
    async create(data) {
        const parsed = userSchema.safeParse(req.body);

        if (!parsed.success) {
            const error = new Error('Invalid user data');
            error.status = 400;
            throw error;
        }

        const { senha, role='USER' } = parsed.data; 
        const hashedPassword = await bcrypt.hash(senha, 10);

        return UserRepository.create({
            ...parsed.data,
            senha: hashedPassword,
            role: role
        });
    }
}

export default UserService;