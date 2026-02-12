const errorLogger = (err, req, res, next) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] Error:`, {
        message: err.message,
        stack: err.stack,
        method: req.method,
        path: req.path,
        user: req.user?.id || 'anonymous'
    });
    next(err);
};

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Внутренняя ошибка сервера';

    res.status(statusCode).json({
        error: message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

module.exports = { errorLogger, errorHandler };
