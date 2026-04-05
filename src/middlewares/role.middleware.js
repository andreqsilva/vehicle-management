const roleMiddleware = (requiredRole) => {
    return (req, res, next) => {
        const userRole = req.user?.role;
        if (!userRole) {
            const error = new Error('User role not found');
            error.status = 403;
            error.code = 'ROLE_NOT_FOUND';
            return next(error);
        }

        if (userRole !== requiredRole) {
            const error = new Error('Insufficient permissions');
            error.status = 403;
            error.code = 'INSUFFICIENT_PERMISSIONS';
            return next(error);
        }

        next();
    };
};

export default roleMiddleware;