/**
 * Send a success response.
 * @param {object} res        - Express response object
 * @param {*}      data       - payload to send to client
 * @param {object} [options]
 * @param {number} [options.statusCode=200]
 * @param {string} [options.message='Success']
 */


const success = (res,data = null, options = {}) => {
    return res.status(options.statusCode || 200).json({
        success: true,
        message: options.message || 'Success',
        data,
    });
};

/**
 * Send an error response.
 * @param {object}   res
 * @param {string}   message    - human-readable error description
 * @param {number}   statusCode - HTTP status code
 * @param {object[]} [errors]   - field-level validation errors
 */

const error = (res,message = 'Something went wrong', statusCode = 500, errors = null) => {
    return res.status(statusCode).json({
        success:false,
        message,
        ...(errors && {errors}),
    })
}