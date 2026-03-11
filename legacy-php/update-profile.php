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

// Check if form is submitted
$success = '';
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $name = $_POST['name'] ?? '';
    $phone = $_POST['phone'] ?? '';
    $email = $_POST['email'] ?? '';
    $address = $_POST['address'] ?? '';
    
    // Validate form data
    if (empty($name)) {
        $error = 'Please enter your name';
    } elseif (empty($phone)) {
        $error = 'Please enter your phone number';
    } elseif (empty($email)) {
        $error = 'Please enter your email address';
    } elseif (empty($address)) {
        $error = 'Please enter your address';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = 'Please enter a valid email address';
    } else {
        // Update profile data
        $profileData['name'] = $name;
        $profileData['phone'] = $phone;
        $profileData['email'] = $email;
        $profileData['address'] = $address;
        
        // Show success message
        $success = 'Profile updated successfully';
    }
}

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
    <div class="dashboard-sidebar">
        <div class="logo-section">
            <a href="index.php" class="logo-link">
                <img src="assets/logo.svg" alt="E-MMKB" class="sidebar-logo">
                <span class="sidebar-brand">E-MMKB</span>
            </a>
        </div>
        <div class="sidebar-menu-container">
            <ul class="sidebar-menu">
                <li>
                    <a href="dashboard.php"><i class="fas fa-th-large"></i> Dashboard</a>
                </li>
                <li class="active">
                    <a href="manage-profile.php"><i class="fas fa-user"></i> Profile</a>
                </li>
                <li>
                    <a href="my-infaq.php"><i class="fas fa-hand-holding-heart"></i> My Infaq</a>
                </li>
                <li>
                    <a href="my-waqf.php"><i class="fas fa-gift"></i> My Waqf</a>
                </li>
                <li>
                    <a href="my-kuliah.php"><i class="fas fa-graduation-cap"></i> My Kuliah</a>
                </li>
                <li>
                    <a href="pengurusan-jenazah.php"><i class="fas fa-book"></i> Pengurusan Jenazah</a>
                </li>
                <li>
                    <a href="features.php"><i class="fas fa-list-alt"></i> Features</a>
                </li>
            </ul>
            
            <ul class="sidebar-menu bottom-menu">
                <li>
                    <a href="contact-us.php"><i class="fas fa-envelope"></i> Contact Us</a>
                </li>
                <li>
                    <a href="notifications.php"><i class="fas fa-bell"></i> Notification</a>
                </li>
                <li class="log-out-btn">
                    <a href="logout.php">Log Out</a>
                </li>
            </ul>
        </div>
    </div>

    <!-- Main Content -->
    <div class="dashboard-main">
        <!-- Main Content Area -->
        <div class="profile-content">
            <h1 class="page-title">Update Profile</h1>
            
            <div class="profile-card">
                <div class="profile-header">
                    <div class="profile-avatar">
                        <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User Avatar">
                        <button class="change-avatar-btn" title="Change Profile Picture">
                            <i class="fas fa-camera"></i>
                        </button>
                    </div>
                    <h2 class="profile-name"><?php echo $profileData['name']; ?></h2>
                </div>

                <?php if (!empty($success)): ?>
                    <div class="alert alert-success"><?php echo $success; ?></div>
                <?php endif; ?>
                
                <?php if (!empty($error)): ?>
                    <div class="alert alert-danger"><?php echo $error; ?></div>
                <?php endif; ?>
                
                <form method="post" action="update-profile.php" class="profile-form">
                    <div class="mb-3">
                        <label for="name" class="form-label">Full Name</label>
                        <input type="text" class="form-control" id="name" name="name" value="<?php echo htmlspecialchars($profileData['name']); ?>">
                    </div>
                    
                    <div class="mb-3">
                        <label for="phone" class="form-label">Phone Number</label>
                        <input type="text" class="form-control" id="phone" name="phone" value="<?php echo htmlspecialchars($profileData['phone']); ?>">
                    </div>
                    
                    <div class="mb-3">
                        <label for="email" class="form-label">Email Address</label>
                        <input type="email" class="form-control" id="email" name="email" value="<?php echo htmlspecialchars($profileData['email']); ?>">
                        <?php if ($profileData['email_verified']): ?>
                            <div class="form-text verified-text">
                                <i class="fas fa-check-circle"></i> Email verified
                            </div>
                        <?php else: ?>
                            <div class="form-text">
                                <a href="#" class="verify-link">Verify this email</a>
                            </div>
                        <?php endif; ?>
                    </div>
                    
                    <div class="mb-3">
                        <label for="address" class="form-label">Address</label>
                        <textarea class="form-control" id="address" name="address" rows="3"><?php echo htmlspecialchars($profileData['address']); ?></textarea>
                    </div>
                    
                    <div class="mb-3">
                        <label for="password" class="form-label">Password</label>
                        <input type="password" class="form-control" id="password" name="password" placeholder="Leave blank to keep current password">
                    </div>
                    
                    <div class="mb-3">
                        <label for="confirm_password" class="form-label">Confirm Password</label>
                        <input type="password" class="form-control" id="confirm_password" name="confirm_password" placeholder="Confirm new password">
                    </div>
                    
                    <div class="profile-actions">
                        <button type="submit" class="btn btn-update-profile">Save Changes</button>
                        <a href="manage-profile.php" class="btn-cancel">Cancel</a>
                    </div>
                </form>
            </div>
        </div>
    </div>
</div>

<style>
/* Profile Page Specific Styles */
.dashboard-container {
    display: flex;
    min-height: 100vh;
}

.dashboard-sidebar {
    width: 250px;
    background-color: #f9f2e4;
    display: flex;
    flex-direction: column;
    border-right: 1px solid #e0e0e0;
}

.logo-section {
    padding: 20px;
    text-align: center;
    border-bottom: 1px solid #e0e0e0;
    margin-bottom: 20px;
}

.logo-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: #333;
}

.sidebar-logo {
    height: 40px;
    margin-right: 10px;
}

.sidebar-brand {
    font-size: 1.5rem;
    font-weight: bold;
}

.sidebar-menu-container {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
    padding-bottom: 20px;
}

.sidebar-menu {
    list-style: none;
    padding: 0;
    margin: 0;
}

.sidebar-menu li a {
    padding: 12px 20px;
    display: flex;
    align-items: center;
    color: #333;
    text-decoration: none;
    transition: all 0.3s;
}

.sidebar-menu li a i {
    margin-right: 10px;
    width: 20px;
    text-align: center;
}

.sidebar-menu li.active {
    background-color: #f0b95b;
}

.sidebar-menu li.active a {
    color: white;
    font-weight: 600;
}

.sidebar-menu li:not(.active) a:hover {
    background-color: rgba(240, 185, 91, 0.2);
}

.bottom-menu {
    margin-top: auto;
}

.log-out-btn a {
    color: white;
    background-color: #e74c3c;
    margin: 10px 20px 0;
    text-align: center;
    border-radius: 5px;
}

.log-out-btn a:hover {
    background-color: #c0392b;
}

.dashboard-main {
    flex-grow: 1;
    overflow-y: auto;
}

.profile-content {
    padding: 30px;
    background: url('assets/mosque-pattern-v2.svg') center center repeat;
    background-size: cover;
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
    position: relative;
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

.change-avatar-btn {
    position: absolute;
    bottom: 0;
    right: 0;
    background-color: var(--primary-color);
    color: white;
    border: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s;
}

.change-avatar-btn:hover {
    background-color: var(--primary-dark);
    transform: scale(1.1);
}

.profile-name {
    font-size: 1.5rem;
    margin: 0;
    color: #333;
}

.profile-form .form-control {
    border-radius: 5px;
    border: 1px solid #ddd;
    padding: 10px 15px;
}

.profile-form .form-label {
    color: #333;
    font-weight: 500;
}

.verified-text {
    color: #27ae60;
}

.verified-text i {
    margin-right: 5px;
}

.verify-link {
    color: var(--primary-color);
    text-decoration: none;
}

.verify-link:hover {
    text-decoration: underline;
}

.profile-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 20px;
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

.btn-cancel {
    color: #666;
    text-decoration: none;
}

.btn-cancel:hover {
    color: #333;
    text-decoration: underline;
}

/* Alert styles */
.alert {
    padding: 15px;
    margin-bottom: 20px;
    border-radius: 5px;
    border: 1px solid transparent;
}

.alert-success {
    background-color: rgba(46, 204, 113, 0.15);
    border-color: #2ecc71;
    color: #27ae60;
}

.alert-danger {
    background-color: rgba(231, 76, 60, 0.15);
    border-color: #e74c3c;
    color: #c0392b;
}
</style>

<?php include_once 'includes/footer.php'; ?>