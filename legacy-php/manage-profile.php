<?php
include_once 'includes/db-connect.php';

// Start session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// For demo purposes, we'll use hardcoded profile data
$profileData = [
    'name' => 'Amani',
    'phone' => '+123-456-7890',
    'email' => 'hello@reallygreatsite.com',
    'email_verified' => true,
    'address' => '123 Anywhere St., Any City'
];

// Check if user is in demo mode or logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Display message that we're in demo mode
    $_SESSION['demo_mode'] = true;
    $_SESSION['username'] = 'Demo User';
}

// Include header after all potential redirects
include_once 'includes/header.php';
?>

<!-- Dashboard Page Content -->
<div class="dashboard-container">
    <!-- Sidebar -->
    <?php include_once 'includes/sidebar.php'; ?>

    <!-- Main Content -->
    <div class="dashboard-main">
        <!-- Main Content Area -->
        <div class="profile-content">
            <h1 class="page-title">Manage Profile</h1>
            
            <div class="profile-card">
                <div class="profile-header">
                    <div class="profile-avatar">
                        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User Avatar">
                    </div>
                    <h2 class="profile-name"><?php echo $profileData['name']; ?></h2>
                </div>
                
                <div class="profile-details">
                    <div class="profile-detail-item">
                        <div class="detail-icon">
                            <i class="fas fa-phone"></i>
                        </div>
                        <div class="detail-text">
                            <?php echo $profileData['phone']; ?>
                        </div>
                    </div>
                    
                    <div class="profile-detail-item">
                        <div class="detail-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <div class="detail-text">
                            <?php echo $profileData['email']; ?>
                            <?php if ($profileData['email_verified']): ?>
                                <span class="verified-badge"><i class="fas fa-check-circle"></i> Verified Email</span>
                            <?php endif; ?>
                        </div>
                    </div>
                    
                    <div class="profile-detail-item">
                        <div class="detail-icon">
                            <i class="fas fa-map-marker-alt"></i>
                        </div>
                        <div class="detail-text">
                            <?php echo $profileData['address']; ?>
                        </div>
                    </div>
                </div>
                
                <div class="profile-actions">
                    <a href="update-profile.php" class="btn btn-update-profile">Update Profile</a>
                    <a href="#" class="btn-delete-account">DELETE YOUR ACCOUNT <i class="fas fa-trash"></i></a>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
/* Profile Page Specific Styles */
.profile-content {
    padding: 30px;
    min-height: 100%;
}

.page-title {
    font-size: 1.75rem;
    margin-bottom: 30px;
    color: #333;
    text-align: center;
}

.profile-card {
    background-color: rgba(245, 245, 245, 0.92);
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    max-width: 600px;
    margin: 0 auto;
}

.profile-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px solid #eee;
}

.profile-avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    overflow: hidden;
    margin-bottom: 15px;
    border: 3px solid var(--primary-color);
}

.profile-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.profile-name {
    font-size: 1.5rem;
    margin: 0;
    color: #333;
}

.profile-details {
    margin-bottom: 30px;
}

.profile-detail-item {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
}

.detail-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: var(--primary-color);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
    flex-shrink: 0;
}

.detail-icon i {
    color: white;
    font-size: 18px;
}

.detail-text {
    font-size: 1rem;
    color: #333;
    flex-grow: 1;
}

.verified-badge {
    display: inline-block;
    background-color: rgba(46, 204, 113, 0.15);
    color: #27ae60;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 0.75rem;
    margin-left: 10px;
}

.verified-badge i {
    margin-right: 3px;
}

.profile-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.btn-update-profile {
    background-color: var(--primary-color);
    color: white;
    border: none;
    padding: 10px 30px;
    border-radius: 5px;
    font-weight: 600;
    margin-bottom: 20px;
    text-align: center;
    display: inline-block;
    width: 200px;
    transition: all 0.3s;
}

.btn-update-profile:hover {
    background-color: var(--primary-dark);
    color: white;
    transform: translateY(-2px);
}

.btn-delete-account {
    color: #e74c3c;
    font-size: 0.85rem;
    text-decoration: none;
    transition: all 0.3s;
}

.btn-delete-account:hover {
    color: #c0392b;
    text-decoration: underline;
}

.btn-delete-account i {
    margin-left: 5px;
}
</style>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>