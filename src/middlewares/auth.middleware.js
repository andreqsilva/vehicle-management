import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        const error = new Error('No token provided');
        error.status = 401;
        error.code = 'NO_TOKEN';
        return next(error);
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_TOKEN_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        let error;
        if (err.name === "TokenExpiredError") {
            error = new Error("Token expirado");
            error.code = "EXPIRED_TOKEN";
        } else {
            error = new Error("Token inválido");
            error.code = "INVALID_TOKEN";
        }

        error.status = 401;
        return next(error);
    }
};

export default authMiddleware;