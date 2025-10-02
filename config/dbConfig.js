const dotenv = require('dotenv');
dotenv.config();

const config = {
    // ... other properties
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        // encrypt: false,
        // trustServerCertificate: true,
        // // This line is essential for Windows Authentication
        // trustedConnection: true 
    }
};

module.exports = config;