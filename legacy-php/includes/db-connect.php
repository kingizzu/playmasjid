<?php
// MySQL connection details for XAMPP
$host = 'localhost';      // Default MySQL host in XAMPP
$dbname = 'e_mmkb';       // Your database name
$user = 'root';           // Default XAMPP username
$password = '';           // Default XAMPP password has no password

// Create connection
try {
    // Create a new MySQLi connection
    $conn = new mysqli($host, $user, $password, $dbname);
    
    // Check connection
    if ($conn->connect_error) {
        // If connection fails, create a fallback null connection
        // This allows the site to function without breaking
        $conn = null;
        error_log("Failed to connect to MySQL database: " . $conn->connect_error);
    }
} catch (Exception $e) {
    // If any exception occurs, create a fallback null connection
    $conn = null;
    error_log("Exception when connecting to database: " . $e->getMessage());
}

// Set character set to utf8
if ($conn) {
    $conn->set_charset("utf8");
}
?>
