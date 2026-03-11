<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    // Redirect to login page with a message
    $_SESSION['message'] = 'Please log in to view your waqf information.';
    header('Location: login.php');
    exit;
}

// Sample waqf data (in a real app, this would come from the database)
$waqfCategories = [
    [
        'id' => 1,
        'name' => 'Quranic Waqf',
        'icon' => 'fas fa-quran',
        'description' => 'Support Quran education and distribution'
    ],
    [
        'id' => 2,
        'name' => 'Infrastructure Waqf',
        'icon' => 'fas fa-building',
        'description' => 'Contribute to mosque and community building projects'
    ],
    [
        'id' => 3,
        'name' => 'Social Welfare Waqf',
        'icon' => 'fas fa-hands-helping',
        'description' => 'Help provide for those in need in our community'
    ],
    [
        'id' => 4,
        'name' => 'Books Islamic Waqf',
        'icon' => 'fas fa-book',
        'description' => 'Support Islamic literature and libraries'
    ]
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
        <div class="waqf-content">
            <h1 class="page-title">Manage My Waqf</h1>
            
            <div class="waqf-container">
                <div class="waqf-grid">
                    <?php foreach ($waqfCategories as $category): ?>
                        <div class="waqf-card">
                            <div class="waqf-card-content">
                                <div class="waqf-icon">
                                    <i class="<?php echo $category['icon']; ?>"></i>
                                </div>
                                <div class="waqf-name"><?php echo $category['name']; ?></div>
                            </div>
                            <a href="waqf-details.php?id=<?php echo $category['id']; ?>" class="btn-edit">Edit</a>
                        </div>
                    <?php endforeach; ?>
                </div>
                
                <div class="waqf-actions">
                    <a href="update-waqf.php" class="btn-update">Update</a>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
/* Waqf Page Specific Styles */
.waqf-content {
    padding: 30px;
    min-height: 100%;
}

.page-title {
    font-size: 1.75rem;
    margin-bottom: 30px;
    color: #333;
    text-align: center;
}

.waqf-container {
    background-color: rgba(245, 245, 245, 0.92);
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
}

.waqf-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    width: 100%;
}

.waqf-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;
}

.waqf-card-content {
    background-color: #FEF1D7;
    border-radius: 10px;
    height: 120px;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 20px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.waqf-icon {
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 10px;
}

.waqf-icon i {
    color: #855C22;
    font-size: 2rem;
}

.waqf-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: #333;
}

.btn-edit {
    background-color: #F2A93B;
    color: white;
    border: none;
    padding: 8px 30px;
    border-radius: 5px;
    font-weight: 600;
    text-align: center;
    transition: all 0.3s;
    text-decoration: none;
    min-width: 100px;
}

.btn-edit:hover {
    background-color: var(--primary-dark);
    color: white;
    transform: translateY(-2px);
}

.waqf-actions {
    width: 100%;
    display: flex;
    justify-content: center;
    margin-top: 20px;
}

.btn-update {
    background-color: var(--primary-color);
    color: white;
    border: none;
    padding: 12px 40px;
    border-radius: 5px;
    font-weight: 600;
    text-align: center;
    transition: all 0.3s;
    text-decoration: none;
}

.btn-update:hover {
    background-color: var(--primary-dark);
    color: white;
    transform: translateY(-2px);
}
</style>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>