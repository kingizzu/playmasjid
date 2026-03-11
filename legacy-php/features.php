<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is in demo mode or logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page
    header('Location: login.php');
    exit;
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
        <div class="features-content">
            <h1 class="page-title">Manage Features</h1>
            
            <div class="features-grid">
                <!-- Row 1 -->
                <div class="features-row">
                    <!-- Prayer Times Feature -->
                    <div class="feature-card">
                        <h2 class="feature-title">Manage Prayer Times</h2>
                        <div class="feature-actions">
                            <a href="prayer-times.php" class="btn-feature">View Prayer Times</a>
                            <a href="edit-prayer-times.php" class="btn-feature">Edit Prayer Times</a>
                        </div>
                    </div>
                    
                    <!-- Quran Feature -->
                    <div class="feature-card">
                        <h2 class="feature-title">Manage Quran</h2>
                        <div class="feature-actions">
                            <a href="quran.php" class="btn-feature">View Quran</a>
                            <a href="edit-quran.php" class="btn-feature">Edit Quran</a>
                        </div>
                    </div>
                    
                    <!-- Dua Feature -->
                    <div class="feature-card">
                        <h2 class="feature-title">Manage Dua'</h2>
                        <div class="feature-actions">
                            <a href="dua.php" class="btn-feature">View Dua'</a>
                            <a href="edit-dua.php" class="btn-feature">Edit Dua'</a>
                        </div>
                    </div>
                </div>
                
                <!-- Row 2 -->
                <div class="features-row">
                    <!-- Activity Feature -->
                    <div class="feature-card">
                        <h2 class="feature-title">Manage Activity</h2>
                        <div class="feature-actions">
                            <a href="activity.php" class="btn-feature">View Activity</a>
                            <a href="edit-activity.php" class="btn-feature">Edit Activity</a>
                        </div>
                    </div>
                    
                    <!-- Zakat Feature -->
                    <div class="feature-card">
                        <h2 class="feature-title">Manage Zakat</h2>
                        <div class="feature-actions">
                            <a href="zakat.php" class="btn-feature">View Zakat</a>
                            <a href="edit-zakat.php" class="btn-feature">Edit Zakat</a>
                        </div>
                    </div>
                    
                    <!-- Tasbih Feature -->
                    <div class="feature-card">
                        <h2 class="feature-title">Manage Tasbih</h2>
                        <div class="feature-actions">
                            <a href="tasbih.php" class="btn-feature">View Tasbih</a>
                            <a href="edit-tasbih.php" class="btn-feature">Edit Tasbih</a>
                        </div>
                    </div>
                </div>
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

/* Features Page Specific Styles */
.features-content {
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

.features-grid {
    display: flex;
    flex-direction: column;
    gap: 30px;
    max-width: 1200px;
    margin: 0 auto;
}

.features-row {
    display: flex;
    justify-content: center;
    gap: 30px;
    flex-wrap: wrap;
}

.feature-card {
    background-color: rgba(245, 245, 245, 0.92);
    border-radius: 10px;
    padding: 20px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    width: 300px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.feature-title {
    font-size: 1.3rem;
    color: #333;
    margin: 0;
    text-align: center;
}

.feature-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.btn-feature {
    background-color: #F2A93B;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    font-weight: 600;
    text-align: center;
    transition: all 0.3s;
    text-decoration: none;
}

.btn-feature:hover {
    background-color: #E19220;
    transform: translateY(-2px);
    color: white;
}

/* Responsive adjustment */
@media (max-width: 992px) {
    .features-row {
        flex-direction: column;
        align-items: center;
    }
    
    .feature-card {
        width: 100%;
        max-width: 400px;
    }
}
</style>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>