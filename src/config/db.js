const mysql = require('mysql2');

console.log("db.js loaded");


const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root', // TODO: Change to your database username
    password: 'root1234', // TODO: Change to your database password
    database: 'border',
});

connection.connect(error => {
    if (error) throw error;
    console.log("Successfully connected to the database.");
});

module.exports = connection;
