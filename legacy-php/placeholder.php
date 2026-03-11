<?php
include_once 'includes/db-connect.php';
include_once 'includes/header.php';

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    // Redirect to login page
    header('Location: login.php');
    exit;
}

// Get the page name from the URL
$pageName = basename($_SERVER['PHP_SELF'], '.php');
$pageTitle = ucwords(str_replace('-', ' ', $pageName));

// Format title nicely
$pageTitle = str_replace('My ', 'My ', $pageTitle);
?>

<div class="container mt-5 mb-5">
    <div class="row">
        <div class="col-md-12">
            <h1><?php echo $pageTitle; ?></h1>
            <div class="card">
                <div class="card-header">
                    <?php echo $pageTitle; ?> Information
                </div>
                <div class="card-body">
                    <div class="alert alert-info">
                        This page is under construction. The <?php echo strtolower($pageTitle); ?> feature will be available soon.
                    </div>
                    
                    <div class="mt-4">
                        <a href="dashboard.php" class="btn btn-primary">Back to Dashboard</a>
                        <a href="index.php" class="btn btn-secondary">Back to Home</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<?php include_once 'includes/footer.php'; ?>