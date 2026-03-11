<?php
include_once 'includes/db-connect.php';
include_once 'includes/header.php';

// For demo purposes, we'll simulate a logged in user with view_mode=demo in the URL
if (isset($_GET['view_mode']) && $_GET['view_mode'] === 'demo') {
    // Set session variables for demo mode
    $_SESSION['demo_mode'] = true;
    $_SESSION['username'] = 'Admin Demo';
    $_SESSION['is_admin'] = true;
    $username = 'Admin Demo';
    $isAdmin = true;
} else {
    // Check if user is logged in or in demo mode
    if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
        // Display message that we're in demo mode
        echo '<div class="alert alert-warning text-center m-3">This is a preview of the dashboard. <a href="login.php">Click here to go to the login page</a>.</div>';
    }
    
    // Get user information (real or demo)
    $username = $_SESSION['username'] ?? 'Guest';
    $isAdmin = isset($_SESSION['is_admin']) ? $_SESSION['is_admin'] : false;
}
?>

<!-- Dashboard Page Content -->
<div class="dashboard-container">
    <!-- Sidebar -->
    <?php include_once 'includes/sidebar.php'; ?>

    <!-- Main Content -->
    <div class="dashboard-main">
        <!-- Main Content Area -->
        <div class="dashboard-content">
            <div class="row">
                <!-- Profile Management -->
                <div class="col-md-4 mb-4">
                    <div class="dashboard-card">
                        <h3>Manage Profile</h3>
                        <div class="dashboard-card-actions">
                            <a href="manage-profile.php" class="btn btn-dashboard">View Profile</a>
                            <a href="update-profile.php" class="btn btn-dashboard">Update Profile</a>
                        </div>
                    </div>
                </div>
                
                <!-- Infaq Management -->
                <div class="col-md-4 mb-4">
                    <div class="dashboard-card">
                        <h3>Manage My Infaq</h3>
                        <div class="dashboard-card-actions">
                            <a href="my-infaq.php" class="btn btn-dashboard">View Infaq</a>
                            <a href="edit-infaq.php" class="btn btn-dashboard">Edit Infaq</a>
                        </div>
                    </div>
                </div>
                
                <!-- Waqf Management -->
                <div class="col-md-4 mb-4">
                    <div class="dashboard-card">
                        <h3>Manage My Waqf</h3>
                        <div class="dashboard-card-actions">
                            <a href="my-waqf.php" class="btn btn-dashboard">View Waqf</a>
                            <a href="edit-waqf.php" class="btn btn-dashboard">Edit Waqf</a>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="row">
                <!-- Kuliah Management -->
                <div class="col-md-4 mb-4">
                    <div class="dashboard-card">
                        <h3>Manage My Kuliah</h3>
                        <div class="dashboard-card-actions">
                            <a href="my-kuliah.php" class="btn btn-dashboard">View Kuliah</a>
                            <a href="edit-kuliah.php" class="btn btn-dashboard">Edit Kuliah</a>
                        </div>
                    </div>
                </div>
                
                <!-- Pengurusan Jenazah -->
                <div class="col-md-4 mb-4">
                    <div class="dashboard-card">
                        <h3>Manage Pengurusan Jenazah</h3>
                        <div class="dashboard-card-actions">
                            <a href="pengurusan-jenazah.php" class="btn btn-dashboard">View Pengurusan Jenazah</a>
                            <a href="edit-pengurusan-jenazah.php" class="btn btn-dashboard">Edit Pengurusan Jenazah</a>
                        </div>
                    </div>
                </div>
                
                <!-- Features Management -->
                <div class="col-md-4 mb-4">
                    <div class="dashboard-card">
                        <h3>Manage Features</h3>
                        <div class="dashboard-card-actions">
                            <a href="features.php" class="btn btn-dashboard">View All Features</a>
                            <a href="edit-features.php" class="btn btn-dashboard">Edit All Features</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Using global CSS from style.css -->

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>