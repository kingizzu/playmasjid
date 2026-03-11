<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page with a message
    $_SESSION['message'] = 'Please log in to update kuliah.';
    header('Location: login.php');
    exit;
}

// Process form submission
$success_message = '';
$error_message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // In a real app, this would update the database
    // For this demo, we'll just show a success message
    $success_message = 'All kuliah information has been updated successfully!';
}

// Include header after all potential redirects
include_once 'includes/header.php';
?>

<!-- Dashboard Page Content -->
<div class="dashboard-container">
    <!-- Sidebar -->
    <div class="dashboard-sidebar">
        <div class="logo-section">
            <div class="logo-link">
                <img src="assets/logo.svg" alt="E-MMKB" class="sidebar-logo">
                <span class="sidebar-brand">E-MMKB</span>
            </div>
        </div>
        <div class="sidebar-menu-container">
            <ul class="sidebar-menu">
                <li class="has-submenu active">
                    <a href="javascript:void(0);" class="toggle-submenu"><i class="fas fa-th-large"></i> <span>Dashboard</span> <i class="fas fa-chevron-down submenu-icon"></i></a>
                    <ul class="submenu">
                        <li>
                            <a href="dashboard.php"><i class="fas fa-tachometer-alt"></i> <span>Overview</span></a>
                        </li>
                        <li>
                            <a href="manage-profile.php"><i class="fas fa-user"></i> <span>Profile</span></a>
                        </li>
                        <li>
                            <a href="my-infaq.php"><i class="fas fa-hand-holding-heart"></i> <span>My Infaq</span></a>
                        </li>
                        <li>
                            <a href="my-waqf.php"><i class="fas fa-gift"></i> <span>My Waqf</span></a>
                        </li>
                        <li class="active">
                            <a href="my-kuliah.php"><i class="fas fa-graduation-cap"></i> <span>My Kuliah</span></a>
                        </li>
                        <li>
                            <a href="pengurusan-jenazah.php"><i class="fas fa-book"></i> <span>Pengurusan Jenazah</span></a>
                        </li>
                    </ul>
                </li>
                <li>
                    <a href="features.php"><i class="fas fa-list-alt"></i> <span>Features</span></a>
                </li>
            </ul>
            
            <ul class="sidebar-menu bottom-menu">
                <li>
                    <a href="contact-us.php"><i class="fas fa-envelope"></i> <span>Contact Us</span></a>
                </li>
                <li>
                    <a href="notifications.php"><i class="fas fa-bell"></i> <span>Notification</span></a>
                </li>
                <li class="log-out-btn">
                    <a href="logout.php"><span>Log Out</span></a>
                </li>
            </ul>
        </div>
    </div>

    <!-- Main Content -->
    <div class="dashboard-main">
        <!-- Main Content Area -->
        <div class="kuliah-content">
            <div class="kuliah-details-header">
                <h1 class="page-title">Update All Kuliah</h1>
                <a href="my-kuliah.php" class="btn-back"><i class="fas fa-arrow-left"></i> Back to Kuliah List</a>
            </div>
            
            <?php if ($success_message): ?>
                <div class="alert alert-success"><?php echo $success_message; ?></div>
            <?php endif; ?>
            
            <?php if ($error_message): ?>
                <div class="alert alert-error"><?php echo $error_message; ?></div>
            <?php endif; ?>
            
            <div class="kuliah-container">
                <div class="update-instructions">
                    <p>This page allows you to perform bulk updates to all kuliah schedules and information. You can:</p>
                    <ul>
                        <li>Set special holiday schedule changes for all kuliah</li>
                        <li>Update the featured kuliah that appears on the main page</li>
                        <li>Add or remove kuliah categories</li>
                        <li>Make global announcements for all kuliah participants</li>
                    </ul>
                </div>
                
                <form action="update-kuliah.php" method="post" class="update-form">
                    <div class="form-section">
                        <h3>Featured Kuliah</h3>
                        <div class="form-group">
                            <label for="featured_kuliah">Select Featured Kuliah</label>
                            <select id="featured_kuliah" name="featured_kuliah">
                                <option value="1" selected>KULIAH DHUHA (Current)</option>
                                <option value="2">KELAS TAFAQQUH</option>
                                <option value="3">KULIAH SUBUH</option>
                                <option value="4">KULIAH MAGHRIB</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="featured_title">Featured Title</label>
                            <input type="text" id="featured_title" name="featured_title" value="KULIAH DHUHA">
                        </div>
                        
                        <div class="form-group">
                            <label for="featured_subtitle">Featured Subtitle</label>
                            <input type="text" id="featured_subtitle" name="featured_subtitle" value="CINTA SUNNAH RASYULLAH">
                        </div>
                        
                        <div class="form-group">
                            <label for="featured_date">Featured Date</label>
                            <input type="text" id="featured_date" name="featured_date" value="31 OKTOBER 2024">
                        </div>
                    </div>
                    
                    <div class="form-section">
                        <h3>Holiday Schedule</h3>
                        <div class="form-group checkbox-group">
                            <label class="checkbox-label">
                                <input type="checkbox" name="apply_holiday_schedule">
                                Apply Special Holiday Schedule
                            </label>
                        </div>
                        
                        <div class="form-group">
                            <label for="holiday_start">Holiday Start Date</label>
                            <input type="date" id="holiday_start" name="holiday_start">
                        </div>
                        
                        <div class="form-group">
                            <label for="holiday_end">Holiday End Date</label>
                            <input type="date" id="holiday_end" name="holiday_end">
                        </div>
                        
                        <div class="form-group">
                            <label for="holiday_message">Holiday Message (Optional)</label>
                            <textarea id="holiday_message" name="holiday_message" rows="3" placeholder="e.g., All kuliah will be paused during Eid celebration from 15-20 July."></textarea>
                        </div>
                    </div>
                    
                    <div class="form-section">
                        <h3>Global Announcement</h3>
                        <div class="form-group">
                            <label for="announcement_title">Announcement Title</label>
                            <input type="text" id="announcement_title" name="announcement_title" placeholder="e.g., New Speaker for Kuliah Dhuha">
                        </div>
                        
                        <div class="form-group">
                            <label for="announcement_message">Announcement Message</label>
                            <textarea id="announcement_message" name="announcement_message" rows="4" placeholder="Type your announcement message here..."></textarea>
                        </div>
                        
                        <div class="form-group checkbox-group">
                            <label class="checkbox-label">
                                <input type="checkbox" name="show_announcement" checked>
                                Show this announcement to all users
                            </label>
                        </div>
                    </div>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn-save">Update All Kuliah</button>
                        <a href="my-kuliah.php" class="btn-cancel">Cancel</a>
                    </div>
                </form>
            </div>
        </div>
    </div>
</div>

<style>
/* Dashboard Container and Sidebar Styles */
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
    transition: all 0.3s ease;
    z-index: 100;
}

/* Sidebar collapsed styles */
.sidebar-collapsed .dashboard-sidebar {
    width: 70px;
    overflow: hidden;
}

.sidebar-collapsed .sidebar-menu li a span,
.sidebar-collapsed .sidebar-brand,
.sidebar-collapsed .logo-link span {
    display: none !important;
}

.sidebar-collapsed .logo-section {
    padding: 15px 10px;
}

.sidebar-collapsed .sidebar-menu li a {
    padding: 15px 0;
    justify-content: center;
}

.sidebar-collapsed .sidebar-menu li a i {
    margin-right: 0;
    font-size: 1.2rem;
}

.sidebar-collapsed .log-out-btn a {
    margin: 10px 5px 0;
}

/* Toggle icon for sidebar */
.logo-link {
    cursor: pointer;
    position: relative;
}

.logo-link::after {
    content: "\f053";  /* Font Awesome chevron-left icon */
    font-family: "Font Awesome 5 Free";
    font-weight: 900;
    position: absolute;
    right: 5px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--primary-color);
    font-size: 0.8rem;
    opacity: 0.7;
    transition: all 0.3s ease;
}

.sidebar-collapsed .logo-link::after {
    content: "\f054";  /* Font Awesome chevron-right icon */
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
    cursor: pointer;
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

/* Submenu icon styling */
.submenu-icon {
    margin-left: auto !important;
    transition: transform 0.3s;
}

li.has-submenu.active .submenu-icon {
    transform: rotate(180deg);
}

/* Submenu styling */
.submenu {
    background-color: #f0e6d4;
    list-style: none;
    padding: 0;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
}

li.has-submenu.active .submenu {
    max-height: 500px; /* Arbitrary large height to accommodate all items */
}

.sidebar-collapsed .submenu {
    position: absolute;
    left: 70px;
    top: 0;
    width: 180px;
    box-shadow: 2px 2px 5px rgba(0,0,0,0.1);
    border-radius: 0 5px 5px 0;
    z-index: 100;
    background: #f9f9f9;
    display: none;
}

.sidebar-collapsed li.has-submenu:hover .submenu {
    display: block;
}

.submenu li a {
    padding: 10px 15px 10px 45px !important;
    font-size: 0.95rem;
}

.submenu li a:hover {
    background-color: rgba(240, 185, 91, 0.2);
}

.submenu li.active a {
    background-color: rgba(240, 185, 91, 0.4);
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

/* Update Kuliah Page Specific Styles */
.kuliah-content {
    padding: 30px;
    background: url('assets/mosque-pattern-v2.svg') center center repeat;
    background-size: cover;
    min-height: 100%;
}

.kuliah-details-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.page-title {
    font-size: 1.75rem;
    color: #333;
    margin: 0;
}

.btn-back {
    color: #555;
    display: flex;
    align-items: center;
    font-size: 0.9rem;
    text-decoration: none;
    transition: all 0.3s;
}

.btn-back i {
    margin-right: 5px;
}

.btn-back:hover {
    color: var(--primary-color);
}

.alert {
    padding: 12px 15px;
    border-radius: 5px;
    margin-bottom: 20px;
    text-align: center;
}

.alert-success {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.alert-error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}

.kuliah-container {
    background-color: rgba(245, 245, 245, 0.92);
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    max-width: 800px;
    margin: 0 auto;
}

.update-instructions {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 25px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.update-instructions p {
    margin-top: 0;
    color: #555;
}

.update-instructions ul {
    color: #555;
    padding-left: 20px;
}

.update-instructions li {
    margin-bottom: 8px;
}

.update-form {
    background-color: #fff;
    border-radius: 8px;
    padding: 25px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.form-section {
    margin-bottom: 30px;
    padding-bottom: 25px;
    border-bottom: 1px solid #eee;
}

.form-section:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
}

.form-section h3 {
    font-size: 1.2rem;
    color: #333;
    margin-top: 0;
    margin-bottom: 20px;
}

.form-group {
    margin-bottom: 20px;
}

.form-group:last-child {
    margin-bottom: 0;
}

.form-group label {
    display: block;
    font-size: 0.95rem;
    color: #555;
    margin-bottom: 8px;
    font-weight: 500;
}

.form-group input[type="text"],
.form-group input[type="date"],
.form-group textarea,
.form-group select {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 1rem;
    transition: border-color 0.3s;
}

.form-group input[type="text"]:focus,
.form-group input[type="date"]:focus,
.form-group textarea:focus,
.form-group select:focus {
    border-color: #F2A93B;
    outline: none;
}

.form-group textarea {
    resize: vertical;
    min-height: 80px;
}

.checkbox-group {
    display: flex;
}

.checkbox-label {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
    margin-right: 8px;
}

.form-actions {
    display: flex;
    justify-content: space-between;
    margin-top: 30px;
}

.btn-save,
.btn-cancel {
    padding: 10px 25px;
    border-radius: 5px;
    font-weight: 600;
    text-align: center;
    transition: all 0.3s;
    text-decoration: none;
    cursor: pointer;
}

.btn-save {
    background-color: #F2A93B;
    color: white;
    border: none;
}

.btn-save:hover {
    background-color: #E19220;
    transform: translateY(-2px);
}

.btn-cancel {
    background-color: #f1f1f1;
    color: #555;
    border: 1px solid #ddd;
}

.btn-cancel:hover {
    background-color: #e5e5e5;
}

/* Responsive adjustment for update page */
@media (max-width: 768px) {
    .kuliah-details-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
    }

    .form-actions {
        flex-direction: column;
        gap: 15px;
    }

    .btn-save, .btn-cancel {
        width: 100%;
    }
}
</style>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>