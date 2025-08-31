const createStatusCodeError = function (statusCode, message, body) {
    return Object.assign(new Error(), {
        statusCode,
        message,
        body,
    });
};

const badRequestError = (msg) => createStatusCodeError(422, msg);

const unverifiedError = (message) => createStatusCodeError(412, message);

const forbiddenError = (msg) => createStatusCodeError(403, msg);

const unauthorizedError = (msg) => createStatusCodeError(401, msg);

const notFoundError = (msg) => createStatusCodeError(404, msg);

const gonePage = (msg) => createStatusCodeError(400, msg);

const errorResponse = (res, message, statusCode) => {
    res.statusCode = statusCode;
    return res.json({
        success: false,
        statusCode,
        message,
    });
};

const checkResponse = async (res, data, message) => {
    if (!data) {
        return await badRequestError('Error');
    }
    return { body: data, statusCode: 200, message };
};

const checkResponseHeader = async (res, code, data, message) => {
    if (!data) {
        return await badRequestError('Error');
    }
    return {res, body: data, statusCode: code, message };
};

// Response handlers
const successResponse = (res, code, data, message) => res.status(code || 200).json({
    success: true,
    statusCode: code,
    data,
    message,
});

const successData = function (message, data = '') {
    return { statusCode: 200, message, body: data };
};

const okResponse = function (res, data, message) {
    res.statusCode = 200;
    if (!message) {
        message = '';
    }
    return successResponse(res, 200, data, message);
};

const createdResponse = (res, data, message) => successResponse(res, 201, data, message);

const noContentResponse = (res, message) => successResponse(res, 204, {}, message);

function pagination (req) {
    const page = req.query.page || 1;
    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 10;
    let offset = req.query.offset || limit * (page - 1);
    offset = parseInt(offset, 10);
    return { page, limit, offset };
}

function capitalizeFirstLetter(str) {
    return str.replace(/\b\w/g, function(char) {
        return char.toUpperCase();
    });
}

module.exports = {
    checkResponse,
    checkResponseHeader,
    badRequestError,
    okResponse,
    errorResponse,
    successData,
    unverifiedError,
    forbiddenError,
    noContentResponse,
    createdResponse,
    notFoundError,
    unauthorizedError,
    gonePage,
    pagination,
    capitalizeFirstLetter,
};
