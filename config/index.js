require('dotenv').config();

const config = {
    env: process.env.NODE_ENV || 'development',
    isDev:(process.env.NODE_ENV || 'development') === 'development',

    server:{
        port:parseInt(process.env.PORT,10) || 3000,
    },

    db:{
        uri:process.env.MONGO_URI || 'mongodb+srv://omkarwarik1204_db_user:fubs8oAKeYgqaTti@cluster1.6yois9a.mongodb.net/Api',
    },

    jwt:{
        secret: process.env.JWT_SECRET ,
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
   

};
module.exprts = config;