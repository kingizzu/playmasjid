<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page with a message
    $_SESSION['message'] = 'Please log in to edit kuliah details.';
    header('Location: login.php');
    exit;
}

// Get kuliah ID from URL
$kuliah_id = isset($_GET['id']) ? intval($_GET['id']) : 0;

// Sample kuliah categories (in a real app, this would come from the database)
$kuliahCategories = [
    1 => [
        'id' => 1,
        'name' => 'KELAS TAFAQQUH',
        'image' => 'assets/kuliah/kelas-tafaqquh.jpg',
        'description' => 'Kelas pengajian ilmu Fiqh untuk memperdalami pemahaman hukum Islam dalam kehidupan seharian.',
        'ustaz' => 'Ustaz Ahmad Dasuki',
        'schedule' => 'Every Saturday, 8:00 AM',
        'location' => 'Classroom 2, E-MMKB',
        'registration_required' => true
    ],
    2 => [
        'id' => 2,
        'name' => 'KULIAH SUBUH',
        'image' => 'assets/kuliah/kuliah-subuh.jpg',
        'description' => 'Kuliah ringkas selepas solat Subuh yang membincangkan tajuk-tajuk berkaitan akidah dan amal ibadah.',
        'ustaz' => 'Ustaz Muhammad Hafiz',
        'schedule' => 'Daily, After Subh Prayer',
        'location' => 'Main Prayer Hall, E-MMKB',
        'registration_required' => false
    ],
    3 => [
        'id' => 3,
        'name' => 'KULIAH MAGHRIB',
        'image' => 'assets/kuliah/kuliah-maghrib.jpg',
        'description' => 'Kuliah selepas solat Maghrib yang membincangkan tafsir Al-Quran dan hadis-hadis pilihan.',
        'ustaz' => 'Ustaz Abdullah',
        'schedule' => 'Daily, After Maghrib Prayer',
        'location' => 'Main Prayer Hall, E-MMKB',
        'registration_required' => false
    ]
];

// If kuliah ID doesn't exist, redirect to main kuliah page
if (!isset($kuliahCategories[$kuliah_id])) {
    header('Location: my-kuliah.php');
    exit;
}

// Get the current kuliah category
$currentKuliah = $kuliahCategories[$kuliah_id];

// Process form submission
$success_message = '';
$error_message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // In a real app, this would update the database
    // For this demo, we'll just show a success message
    $success_message = 'Kuliah details updated successfully!';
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
                <h1 class="page-title">Edit <?php echo $currentKuliah['name']; ?></h1>
                <a href="my-kuliah.php" class="btn-back"><i class="fas fa-arrow-left"></i> Back to All Kuliah</a>
            </div>
            
            <?php if ($success_message): ?>
                <div class="alert alert-success"><?php echo $success_message; ?></div>
            <?php endif; ?>
            
            <?php if ($error_message): ?>
                <div class="alert alert-error"><?php echo $error_message; ?></div>
            <?php endif; ?>
            
            <div class="kuliah-container kuliah-details-container">
                <div class="kuliah-edit-content">
                    <div class="kuliah-preview">
                        <img src="<?php echo $currentKuliah['image']; ?>" alt="<?php echo $currentKuliah['name']; ?>" class="kuliah-image">
                        <h3 class="kuliah-title"><?php echo $currentKuliah['name']; ?></h3>
                    </div>
                    
                    <form action="edit-kuliah.php?id=<?php echo $kuliah_id; ?>" method="post" class="kuliah-edit-form">
                        <div class="form-group">
                            <label for="kuliah_title">Kuliah Title</label>
                            <input type="text" id="kuliah_title" name="kuliah_title" value="<?php echo $currentKuliah['name']; ?>" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="kuliah_ustaz">Ustaz/Speaker</label>
                            <input type="text" id="kuliah_ustaz" name="kuliah_ustaz" value="<?php echo $currentKuliah['ustaz']; ?>" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="kuliah_schedule">Schedule</label>
                            <input type="text" id="kuliah_schedule" name="kuliah_schedule" value="<?php echo $currentKuliah['schedule']; ?>" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="kuliah_location">Location</label>
                            <input type="text" id="kuliah_location" name="kuliah_location" value="<?php echo $currentKuliah['location']; ?>" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="kuliah_description">Description</label>
                            <textarea id="kuliah_description" name="kuliah_description" rows="4" required><?php echo $currentKuliah['description']; ?></textarea>
                        </div>
                        
                        <div class="form-group checkbox-group">
                            <label class="checkbox-label">
                                <input type="checkbox" name="registration_required" <?php echo $currentKuliah['registration_required'] ? 'checked' : ''; ?>>
                                Registration Required
                            </label>
                        </div>
                        
                        <div class="form-group">
                            <label for="kuliah_image">Kuliah Image</label>
                            <div class="image-upload-container">
                                <div class="current-image">
                                    <p>Current image: <span class="image-filename"><?php echo basename($currentKuliah['image']); ?></span></p>
                                </div>
                                <input type="file" id="kuliah_image" name="kuliah_image" accept="image/*">
                                <p class="upload-note">Recommended size: 400x300 pixels, JPG or PNG format</p>
                            </div>
                        </div>
                        
                        <div class="form-actions">
                            <button type="submit" class="btn-save">Save Changes</button>
                            <a href="my-kuliah.php" class="btn-cancel">Cancel</a>
                        </div>
                    </form>
                </div>
                
                <div class="kuliah-enrollment">
                    <h3>Enrollment Status</h3>
                    <div class="enrollment-stats">
                        <div class="stat-card">
                            <div class="stat-title">Total Participants</div>
                            <div class="stat-value">45</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-title">Capacity</div>
                            <div class="stat-value">60</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-title">Next Session</div>
                            <div class="stat-value">May 15, 2025</div>
                        </div>
                    </div>
                    
                    <div class="registration-options">
                        <h4>Registration Options</h4>
                        <div class="form-group checkbox-group">
                            <label class="checkbox-label">
                                <input type="checkbox" name="open_registration" checked>
                                Open for Registration
                            </label>
                        </div>
                        <div class="form-group">
                            <label for="max_participants">Maximum Participants</label>
                            <input type="number" id="max_participants" name="max_participants" value="60" min="1">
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

/* Kuliah Edit Page Specific Styles */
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
    max-width: 900px;
    margin: 0 auto;
}

.kuliah-details-container {
    display: flex;
    flex-direction: column;
    gap: 30px;
}

.kuliah-edit-content {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.kuliah-preview {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.kuliah-image {
    width: 100%;
    max-width: 300px;
    height: auto;
    border-radius: 8px;
    margin-bottom: 15px;
    box-shadow: 0 3px 8px rgba(0,0,0,0.1);
}

.kuliah-title {
    font-size: 1.4rem;
    color: #333;
    margin: 0;
    text-align: center;
}

.kuliah-edit-form {
    background-color: #fff;
    border-radius: 8px;
    padding: 25px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;
    font-size: 0.95rem;
    color: #555;
    margin-bottom: 8px;
    font-weight: 500;
}

.form-group input[type="text"],
.form-group input[type="number"],
.form-group textarea {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 1rem;
    transition: border-color 0.3s;
}

.form-group input[type="text"]:focus,
.form-group input[type="number"]:focus,
.form-group textarea:focus {
    border-color: #F2A93B;
    outline: none;
}

.form-group textarea {
    resize: vertical;
    min-height: 100px;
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

.image-upload-container {
    border: 1px dashed #ddd;
    padding: 15px;
    border-radius: 5px;
    background-color: #f9f9f9;
}

.current-image {
    margin-bottom: 15px;
}

.image-filename {
    font-weight: 600;
    color: #333;
}

.upload-note {
    margin-top: 10px;
    font-size: 0.85rem;
    color: #777;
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

.kuliah-enrollment {
    background-color: #fff;
    border-radius: 8px;
    padding: 25px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}

.kuliah-enrollment h3 {
    font-size: 1.2rem;
    color: #333;
    margin-top: 0;
    margin-bottom: 20px;
    text-align: center;
}

.enrollment-stats {
    display: flex;
    justify-content: space-between;
    gap: 15px;
    margin-bottom: 25px;
}

.stat-card {
    flex: 1;
    background-color: #f9f9f9;
    border-radius: 8px;
    padding: 15px;
    text-align: center;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.stat-title {
    font-size: 0.85rem;
    color: #777;
    margin-bottom: 8px;
}

.stat-value {
    font-size: 1.2rem;
    font-weight: 600;
    color: #333;
}

.registration-options {
    background-color: #f9f9f9;
    border-radius: 8px;
    padding: 20px;
    margin-top: 20px;
}

.registration-options h4 {
    font-size: 1.1rem;
    color: #333;
    margin-top: 0;
    margin-bottom: 15px;
}

/* Responsive adjustment for details page */
@media (max-width: 768px) {
    .kuliah-details-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
    }

    .enrollment-stats {
        flex-direction: column;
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