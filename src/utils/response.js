exports.success = (data) => ({
    success: true,
    data,
});

exports.fail = (message, statusCode = 400) => ({
    success: false,
    message,
    status: statusCode,
});