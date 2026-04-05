const ErrorMiddleware = {
    notFound(req, res, next) {
        const error = new Error("Resource Not Found");
        error.status = 404;
        error.code = "NOT_FOUND";
        next(error);
    },

    handleError(err, req, res, next) {
        console.error("Error:", err);

        const status = err.status || 500;
        const response = {
            error: {
                message: err.message || "Internal Server Error",
                code: err.code || "INTERNAL_ERROR"
            }
        };

        res.status(status).json(response);
    }
};

export default ErrorMiddleware;