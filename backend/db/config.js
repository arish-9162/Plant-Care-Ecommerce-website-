
const mysql = require('mysql');

// Create a connection to the database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'mohammad',
  database: 'school',
});

// Connect to the database
connection.connect((error) => {
  if (error) {
    console.log('Error connecting to the database:', error.message);
  } else {
    console.log('DB connected successfully');
  }
});

// Export the connection object
module.exports = connection;
