<?php
include_once 'includes/db-connect.php';

// Start session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// For demo purposes, we'll use hardcoded infaq data
$infaqCategories = [
    [
        'id' => 1,
        'name' => 'School Fund',
        'icon' => 'fas fa-graduation-cap',
        'description' => 'Donations for educational programs and school maintenance',
        'amount' => 250.00,
        'status' => 'active'
    ],
    [
        'id' => 2,
        'name' => 'Subuh Breakfast',
        'icon' => 'fas fa-utensils',
        'description' => 'Donations for providing breakfast after Subuh (dawn) prayer',
        'amount' => 150.00,
        'status' => 'active'
    ],
    [
        'id' => 3,
        'name' => 'Mosque Development',
        'icon' => 'fas fa-mosque',
        'description' => 'Donations for mosque construction and maintenance',
        'amount' => 500.00,
        'status' => 'active'
    ]
];

// Initialize variables
$success = '';
$error = '';

// Process form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $totalAmount = 0;
    $hasError = false;
    
    foreach ($infaqCategories as $index => $category) {
        $amount = isset($_POST['amount_' . $category['id']]) ? floatval($_POST['amount_' . $category['id']]) : 0;
        $status = isset($_POST['status_' . $category['id']]) ? $_POST['status_' . $category['id']] : '';
        
        // Validate form data
        if ($amount < 0) {
            $error = 'Please enter valid amounts (zero or positive numbers)';
            $hasError = true;
            break;
        } elseif (empty($status)) {
            $error = 'Please select a status for all categories';
            $hasError = true;
            break;
        } else {
            // Update category data (in a real application, this would update the database)
            $infaqCategories[$index]['amount'] = $amount;
            $infaqCategories[$index]['status'] = $status;
            
            // Add to total amount if status is active
            if ($status === 'active') {
                $totalAmount += $amount;
            }
        }
    }
    
    if (!$hasError) {
        // Show success message
        $success = 'All infaq categories updated successfully. Total active donation amount: RM' . number_format($totalAmount, 2);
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
            <div class="logo-link">
                <img src="assets/logo.svg" alt="E-MMKB" class="sidebar-logo">
                <span class="sidebar-brand">E-MMKB</span>
            </div>
        </div>
        <div class="sidebar-menu-container">
            <ul class="sidebar-menu">
                <li>
                    <a href="dashboard.php"><i class="fas fa-th-large"></i> <span>Dashboard</span></a>
                </li>
                <li>
                    <a href="manage-profile.php"><i class="fas fa-user"></i> <span>Profile</span></a>
                </li>
                <li class="active">
                    <a href="my-infaq.php"><i class="fas fa-hand-holding-heart"></i> <span>My Infaq</span></a>
                </li>
                <li>
                    <a href="my-waqf.php"><i class="fas fa-gift"></i> <span>My Waqf</span></a>
                </li>
                <li>
                    <a href="my-kuliah.php"><i class="fas fa-graduation-cap"></i> <span>My Kuliah</span></a>
                </li>
                <li>
                    <a href="pengurusan-jenazah.php"><i class="fas fa-book"></i> <span>Pengurusan Jenazah</span></a>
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
        <div class="infaq-content">
            <h1 class="page-title">Update All Infaq</h1>
            
            <div class="infaq-container">
                <?php if (!empty($success)): ?>
                    <div class="alert alert-success"><?php echo $success; ?></div>
                <?php endif; ?>
                
                <?php if (!empty($error)): ?>
                    <div class="alert alert-danger"><?php echo $error; ?></div>
                <?php endif; ?>
                
                <form method="post" action="update-infaq.php" class="infaq-form">
                    <?php foreach ($infaqCategories as $category): ?>
                        <div class="infaq-category-section">
                            <div class="infaq-category-header">
                                <div class="category-icon">
                                    <i class="<?php echo $category['icon']; ?>"></i>
                                </div>
                                <h2 class="category-name"><?php echo $category['name']; ?></h2>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="amount_<?php echo $category['id']; ?>" class="form-label">Donation Amount (RM)</label>
                                    <input type="number" class="form-control" id="amount_<?php echo $category['id']; ?>" name="amount_<?php echo $category['id']; ?>" min="0" step="0.01" value="<?php echo $category['amount']; ?>">
                                </div>
                                
                                <div class="form-group">
                                    <label for="status_<?php echo $category['id']; ?>" class="form-label">Status</label>
                                    <select class="form-control" id="status_<?php echo $category['id']; ?>" name="status_<?php echo $category['id']; ?>">
                                        <option value="active" <?php echo $category['status'] === 'active' ? 'selected' : ''; ?>>Active</option>
                                        <option value="inactive" <?php echo $category['status'] === 'inactive' ? 'selected' : ''; ?>>Inactive</option>
                                        <option value="pending" <?php echo $category['status'] === 'pending' ? 'selected' : ''; ?>>Pending</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    <?php endforeach; ?>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn-save">Save All Changes</button>
                        <a href="my-infaq.php" class="btn-cancel">Cancel</a>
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

/* Update Infaq Page Specific Styles */
.infaq-content {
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

.infaq-container {
    background-color: rgba(245, 245, 245, 0.92);
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    max-width: 800px;
    margin: 0 auto;
}

.infaq-category-section {
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px solid #e0e0e0;
}

.infaq-category-section:last-of-type {
    border-bottom: none;
}

.infaq-category-header {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
}

.category-icon {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: rgba(240, 185, 91, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
    flex-shrink: 0;
}

.category-icon i {
    color: var(--primary-color);
    font-size: 1.5rem;
}

.category-name {
    font-size: 1.4rem;
    margin: 0;
    color: #333;
}

.form-row {
    display: flex;
    gap: 20px;
}

.form-group {
    flex: 1;
    margin-bottom: 20px;
}

.form-label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: #333;
}

.form-control {
    width: 100%;
    padding: 10px 15px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 1rem;
    transition: border-color 0.3s;
}

.form-control:focus {
    border-color: var(--primary-color);
    outline: none;
}

.form-actions {
    display: flex;
    justify-content: space-between;
    margin-top: 30px;
}

.btn-save {
    background-color: var(--primary-color);
    color: white;
    border: none;
    padding: 10px 30px;
    border-radius: 5px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-save:hover {
    background-color: var(--primary-dark);
    transform: translateY(-2px);
}

.btn-cancel {
    background-color: #e0e0e0;
    color: #333;
    border: none;
    padding: 10px 30px;
    border-radius: 5px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s;
}

.btn-cancel:hover {
    background-color: #d0d0d0;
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

/* Responsive styles */
@media (max-width: 768px) {
    .form-row {
        flex-direction: column;
        gap: 0;
    }
    
    .dashboard-container {
        flex-direction: column;
    }
    
    .dashboard-sidebar {
        width: 100%;
    }
}
</style>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>