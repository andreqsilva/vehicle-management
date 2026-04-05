import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import UserRepository from "../repositories/user.repository.js";

const AuthService = {
    async login(email, password) {
        const user = await UserRepository.findEmail(email);
        if (!user) {
            const error = new Error("Unidentified user");
            error.status = 401;
            error.code = "UNAUTHORIZED";
            throw error;
        }

        const authenticated = await bcrypt.compare(password, user.senha);
        if (!authenticated) {
            const error = new Error("Invalid credentials");
            error.status = 401;
            error.code = "UNAUTHORIZED";
            throw error;
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_TOKEN_SECRET,
            { expiresIn: "1h" }
        );

        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            }
        };
    }
}

export default AuthService;