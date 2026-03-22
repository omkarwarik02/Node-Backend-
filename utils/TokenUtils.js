const jwt = require('jsonwebtoken');
const config = require("../config/index");
const {success} = require('./apiResponse');
const { configDotenv } = require('dotenv');
;

//sign JWT Token
const signToken = (userId) => jwt.sign({id:userId},
    config.jwt.secret,
    {expiresIn:config.jwt.expiresIn}

);

//send Token  as Cookie + response body 

const sendTokenResponse =(res,user,statusCode,message) =>{
    const token = signToken(user.id);

    const cookieOptions = {
        httpOnly:true,
        secure:config.env === 'production',
        sameSite:'strict',
        maxAge: 7*24*60*60*1000,
    };
    res.cookie('accessToken',token,cookieOptions);

    return success(res,{user:user.toSafeObject(), token},{statusCode,message})
}

module.exports = { signToken, sendTokenResponse };