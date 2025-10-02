const sql = require('mssql');
const dbConfig = require('./config/dbConfig');

const checkConnection = async () => {
    try {
        await sql.connect(dbConfig);
        console.log('✅ Database connection successful!');
    } catch (err) {
        console.error('❌ Database connection failed:', err.message);
    } finally {
        // Close the connection pool
        await sql.close();
    }
};

checkConnection();