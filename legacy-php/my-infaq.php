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
        'amount' => 0,
        'status' => 'active'
    ],
    [
        'id' => 2,
        'name' => 'Subuh Breakfast',
        'icon' => 'fas fa-utensils',
        'description' => 'Donations for providing breakfast after Subuh (dawn) prayer',
        'amount' => 0,
        'status' => 'active'
    ],
    [
        'id' => 3,
        'name' => 'Mosque Development',
        'icon' => 'fas fa-mosque',
        'description' => 'Donations for mosque construction and maintenance',
        'amount' => 0,
        'status' => 'active'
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
        <div class="infaq-content">
            <h1 class="page-title">Manage My Infaq</h1>
            
            <div class="infaq-container">
                <?php foreach ($infaqCategories as $category): ?>
                    <div class="infaq-category">
                        <div class="infaq-category-card">
                            <div class="infaq-icon">
                                <i class="<?php echo $category['icon']; ?>"></i>
                            </div>
                            <div class="infaq-name"><?php echo $category['name']; ?></div>
                        </div>
                        <a href="edit-infaq.php?id=<?php echo $category['id']; ?>" class="btn-edit">Edit</a>
                    </div>
                <?php endforeach; ?>
                
                <div class="infaq-actions">
                    <a href="update-infaq.php" class="btn-update">Update</a>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
/* Infaq Page Specific Styles */
.infaq-content {
    padding: 30px;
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
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
}

.infaq-category {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

.infaq-category-card {
    width: 100%;
    max-width: 570px;
    background-color: #f8e0c0;
    border-radius: 10px;
    padding: 15px 20px;
    display: flex;
    align-items: center;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.infaq-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
}

.infaq-icon i {
    color: var(--primary-color);
    font-size: 1.25rem;
}

.infaq-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: #333;
}

.btn-edit {
    background-color: var(--primary-color);
    color: white;
    border: none;
    padding: 8px 30px;
    border-radius: 5px;
    font-weight: 600;
    text-align: center;
    transition: all 0.3s;
    text-decoration: none;
    margin-bottom: 15px;
}

.btn-edit:hover {
    background-color: var(--primary-dark);
    color: white;
    transform: translateY(-2px);
}

.infaq-actions {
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