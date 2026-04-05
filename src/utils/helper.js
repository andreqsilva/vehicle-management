const success = (res, data, options={}) => {
    const { status=200, meta } = options;
    return res.status(status).json({
        data,
        ...(meta && { meta })
    });
}

export { success };