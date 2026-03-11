<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    // Redirect to login page with a message
    $_SESSION['message'] = 'Please log in to view waqf details.';
    header('Location: login.php');
    exit;
}

// Get waqf ID from URL
$waqf_id = isset($_GET['id']) ? intval($_GET['id']) : 0;

// Define waqf categories (in a real app, this would come from the database)
$waqfCategories = [
    1 => [
        'id' => 1,
        'name' => 'Quranic Waqf',
        'icon' => 'fas fa-quran',
        'description' => 'Support Quran education and distribution',
        'longDescription' => 'The Quranic Waqf focuses on promoting the learning, teaching, and distribution of the Holy Quran throughout our community. Funds contributed to this waqf help in establishing Quran schools, supporting Quran teachers, printing copies of the Quran, and developing digital Quranic learning resources.'
    ],
    2 => [
        'id' => 2,
        'name' => 'Infrastructure Waqf',
        'icon' => 'fas fa-building',
        'description' => 'Contribute to mosque and community building projects',
        'longDescription' => 'The Infrastructure Waqf funds are allocated for the construction, maintenance, and renovation of mosques, Islamic centers, and community facilities. This includes building new structures, expanding existing ones, and ensuring that our community has adequate physical spaces for worship, education, and social gatherings.'
    ],
    3 => [
        'id' => 3,
        'name' => 'Social Welfare Waqf',
        'icon' => 'fas fa-hands-helping',
        'description' => 'Help provide for those in need in our community',
        'longDescription' => 'The Social Welfare Waqf aims to address the needs of the less fortunate in our community. Funds are used to provide food, clothing, medical assistance, and financial aid to the poor, orphans, widows, and others in need. This waqf embodies the Islamic principle of caring for the disadvantaged members of society.'
    ],
    4 => [
        'id' => 4,
        'name' => 'Books Islamic Waqf',
        'icon' => 'fas fa-book',
        'description' => 'Support Islamic literature and libraries',
        'longDescription' => 'The Books Islamic Waqf is dedicated to promoting Islamic knowledge through literature. Contributions to this waqf support the acquisition, publication, and distribution of Islamic books, the establishment and maintenance of Islamic libraries, and research in Islamic sciences. This waqf helps in preserving and spreading authentic Islamic knowledge.'
    ]
];

// If waqf ID doesn't exist, redirect to main waqf page
if (!isset($waqfCategories[$waqf_id])) {
    header('Location: my-waqf.php');
    exit;
}

// Get the current waqf category
$currentWaqf = $waqfCategories[$waqf_id];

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
                        <li class="active">
                            <a href="my-waqf.php"><i class="fas fa-gift"></i> <span>My Waqf</span></a>
                        </li>
                        <li>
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
        <div class="waqf-content">
            <div class="waqf-details-header">
                <h1 class="page-title"><?php echo $currentWaqf['name']; ?></h1>
                <a href="my-waqf.php" class="btn-back"><i class="fas fa-arrow-left"></i> Back to Waqf Categories</a>
            </div>
            
            <div class="waqf-container waqf-details-container">
                <div class="waqf-details-card">
                    <div class="waqf-details-icon">
                        <i class="<?php echo $currentWaqf['icon']; ?>"></i>
                    </div>
                    
                    <div class="waqf-details-content">
                        <p class="waqf-details-description"><?php echo $currentWaqf['longDescription']; ?></p>
                        
                        <div class="waqf-details-stats">
                            <div class="stat-card">
                                <div class="stat-title">Total Contributions</div>
                                <div class="stat-value">RM 25,750.00</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-title">Your Contributions</div>
                                <div class="stat-value">RM 500.00</div>
                            </div>
                            <div class="stat-card">
                                <div class="stat-title">Current Goal</div>
                                <div class="stat-value">RM 50,000.00</div>
                            </div>
                        </div>
                        
                        <div class="progress-container">
                            <div class="progress-label">
                                <span>Progress towards goal</span>
                                <span>51.5%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 51.5%;"></div>
                            </div>
                        </div>
                        
                        <div class="waqf-details-form">
                            <h3>Make a Contribution</h3>
                            <form action="#" method="post">
                                <div class="form-group">
                                    <label for="amount">Amount (RM)</label>
                                    <input type="number" id="amount" name="amount" min="1" step="1" placeholder="Enter amount" required>
                                </div>
                                
                                <div class="form-group">
                                    <label for="payment_method">Payment Method</label>
                                    <select id="payment_method" name="payment_method" required>
                                        <option value="">Select payment method</option>
                                        <option value="bank_transfer">Bank Transfer</option>
                                        <option value="credit_card">Credit Card</option>
                                        <option value="online_banking">Online Banking</option>
                                        <option value="e-wallet">E-Wallet</option>
                                    </select>
                                </div>
                                
                                <div class="form-group">
                                    <label for="notes">Additional Notes (Optional)</label>
                                    <textarea id="notes" name="notes" rows="3" placeholder="Any special instructions or comments"></textarea>
                                </div>
                                
                                <div class="form-actions">
                                    <button type="submit" class="btn-submit">Contribute Now</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
                
                <div class="waqf-recent-activities">
                    <h3>Recent Activities</h3>
                    <div class="activity-list">
                        <div class="activity-item">
                            <div class="activity-date">23 Apr 2025</div>
                            <div class="activity-details">
                                <div class="activity-title">Contribution Made</div>
                                <div class="activity-description">You contributed RM 200.00 to <?php echo $currentWaqf['name']; ?></div>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-date">15 Mar 2025</div>
                            <div class="activity-details">
                                <div class="activity-title">Contribution Made</div>
                                <div class="activity-description">You contributed RM 300.00 to <?php echo $currentWaqf['name']; ?></div>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-date">10 Jan 2025</div>
                            <div class="activity-details">
                                <div class="activity-title">Project Update</div>
                                <div class="activity-description">New phase of <?php echo $currentWaqf['name']; ?> project has begun</div>
                            </div>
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

/* Waqf Details Page Specific Styles */
.waqf-content {
    padding: 30px;
    background: url('assets/mosque-pattern-v2.svg') center center repeat;
    background-size: cover;
    min-height: 100%;
}

.waqf-details-header {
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

.waqf-container {
    background-color: rgba(245, 245, 245, 0.92);
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    max-width: 900px;
    margin: 0 auto;
}

.waqf-details-container {
    display: flex;
    flex-direction: column;
    gap: 30px;
}

.waqf-details-card {
    display: flex;
    flex-direction: column;
    width: 100%;
}

.waqf-details-icon {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
}

.waqf-details-icon i {
    font-size: 3rem;
    color: #855C22;
    background-color: #FEF1D7;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.waqf-details-content {
    flex-grow: 1;
}

.waqf-details-description {
    color: #555;
    text-align: justify;
    line-height: 1.6;
    margin-bottom: 25px;
}

.waqf-details-stats {
    display: flex;
    justify-content: space-between;
    gap: 15px;
    margin-bottom: 25px;
}

.stat-card {
    flex: 1;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    padding: 15px;
    text-align: center;
}

.stat-title {
    font-size: 0.9rem;
    color: #777;
    margin-bottom: 8px;
}

.stat-value {
    font-size: 1.2rem;
    font-weight: 600;
    color: #333;
}

.progress-container {
    margin-bottom: 25px;
}

.progress-label {
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
    font-size: 0.9rem;
    color: #555;
}

.progress-bar {
    height: 10px;
    background-color: #e0e0e0;
    border-radius: 5px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background-color: #F2A93B;
    border-radius: 5px;
}

.waqf-details-form {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    margin-bottom: 20px;
}

.waqf-details-form h3 {
    font-size: 1.2rem;
    color: #333;
    margin-bottom: 20px;
    text-align: center;
}

.form-group {
    margin-bottom: 15px;
}

.form-group label {
    display: block;
    font-size: 0.9rem;
    color: #555;
    margin-bottom: 5px;
}

.form-group input,
.form-group select,
.form-group textarea {
    width: 100%;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 1rem;
}

.form-group textarea {
    resize: vertical;
}

.form-actions {
    display: flex;
    justify-content: center;
    margin-top: 20px;
}

.btn-submit {
    background-color: #F2A93B;
    color: white;
    border: none;
    padding: 10px 30px;
    border-radius: 5px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-submit:hover {
    background-color: #E19220;
    transform: translateY(-2px);
}

.waqf-recent-activities {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.waqf-recent-activities h3 {
    font-size: 1.2rem;
    color: #333;
    margin-bottom: 20px;
}

.activity-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.activity-item {
    display: flex;
    border-bottom: 1px solid #eee;
    padding-bottom: 15px;
}

.activity-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
}

.activity-date {
    min-width: 80px;
    color: #777;
    font-size: 0.9rem;
}

.activity-details {
    flex-grow: 1;
}

.activity-title {
    font-weight: 600;
    color: #333;
    margin-bottom: 5px;
}

.activity-description {
    color: #555;
    font-size: 0.9rem;
}

/* Responsive adjustment for details page */
@media (max-width: 768px) {
    .waqf-details-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
    }

    .waqf-details-stats {
        flex-direction: column;
    }
}
</style>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>