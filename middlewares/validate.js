const {ValidationResult, validationResult} = require('express-validator');
const AppError = require('../utils/AppError');

const validate = (req,res,next) =>{
    const result = validationResult(req);

    if(result.isEmpty()) return next();

    const errors = result.array().map((e)=>({
        field: e.path,
        message:e.msg,
    }));

    const err = new AppError('Validation failed',422);
    err.errors = errors;
    next(err);
};
module.exports = validate;