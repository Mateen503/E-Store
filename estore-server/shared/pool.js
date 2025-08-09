const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'mateen',
    database: 'estore',
    port: 3306,
    multipleStatements: true,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// Test the connection and handle errors
pool.getConnection()
    .then(connection => {
        console.log('Database connection established successfully');
        connection.release();
    })
    .catch(err => {
        console.error('Error connecting to database:', err.message);
        // Don't crash the server, just log the error
    });

// Override the query method to add error handling
const originalQuery = pool.query;
pool.query = function (...args) {
    return originalQuery.apply(this, args)
        .catch(err => {
            console.error('Database query error:', err.message);
            // Return empty result instead of crashing
            return [[], []];
        });
};

module.exports = pool;