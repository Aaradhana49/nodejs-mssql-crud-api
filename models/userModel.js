const sql = require('mssql');
const dbConfig = require('../config/dbConfig');

// Function to get all users
const getAllUsers = async () => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request().query('SELECT * FROM Users');
        return result.recordset;
    } catch (err) {
        throw err;
    }
};

// Function to get a user by ID
const getUserById = async (id) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request()
            .input('id', sql.Int, id)
            .query('SELECT * FROM Users WHERE id = @id');
        return result.recordset[0];
    } catch (err) {
        throw err;
    }
};

// Function to create a new user
const createUser = async (user) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request()
            .input('name', sql.NVarChar, user.name)
            .input('email', sql.NVarChar, user.email)
            .query('INSERT INTO Users (name, email) OUTPUT INSERTED.id, INSERTED.name, INSERTED.email, INSERTED.created_at VALUES (@name, @email)');
        return result.recordset[0];
    } catch (err) {
        throw err;
    }
};

// Function to update a user by ID
const updateUser = async (id, user) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request()
            .input('id', sql.Int, id)
            .input('name', sql.NVarChar, user.name)
            .input('email', sql.NVarChar, user.email)
            .query('UPDATE Users SET name = @name, email = @email WHERE id = @id; SELECT * FROM Users WHERE id = @id');
        return result.recordset[0];
    } catch (err) {
        throw err;
    }
};

// Function to delete a user by ID
const deleteUser = async (id) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM Users WHERE id = @id');
        return result.rowsAffected[0];
    } catch (err) {
        throw err;
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
