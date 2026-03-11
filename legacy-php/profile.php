<?php
include_once 'includes/db-connect.php';

// Start session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Redirect to the manage-profile page
header('Location: manage-profile.php');
exit;
?>