// const knex = require('knex');
// const config = require('../knexfile');

// const db = knex(config.development);

// module.exports = db;


const mongoose = require('mongoose');
require('dotenv').config();


const URI = process.env.MONGO_CONNECTION_STRING;

const options = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
};

(async () => {
    try {
        mongoose.set('strictQuery', false);
        await mongoose.connect(URI, options);
        // console.log(`Listening on port : ${process.env.PORT}`);
        console.log('established connection to mongodb');
        console.log(`Environment is ${process.env.ENVIRONMENT}`);
    } catch (error) {
        console.log(error);
    }
})();

module.exports = mongoose;
