<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    // Redirect to login page with a message
    $_SESSION['message'] = 'Please log in to view pengurusan jenazah information.';
    header('Location: login.php');
    exit;
}

// Sample jenazah data (in a real app, this would come from the database)
$jenazahServices = [
    [
        'id' => 1,
        'name' => 'Mandi Jenazah',
        'icon' => 'fas fa-water'
    ],
    [
        'id' => 2,
        'name' => 'Kafan',
        'icon' => 'fas fa-tshirt'
    ],
    [
        'id' => 3,
        'name' => 'Solat Jenazah',
        'icon' => 'fas fa-pray'
    ],
    [
        'id' => 4,
        'name' => 'Pengkebumian',
        'icon' => 'fas fa-monument'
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
        <div class="jenazah-content">
            <h1 class="page-title">Pengurusan Jenazah</h1>
            
            <div class="jenazah-container">
                <?php foreach ($jenazahServices as $service): ?>
                    <div class="jenazah-service">
                        <div class="jenazah-service-card">
                            <div class="jenazah-icon">
                                <i class="<?php echo $service['icon']; ?>"></i>
                            </div>
                            <div class="jenazah-name"><?php echo $service['name']; ?></div>
                        </div>
                        <a href="edit-pengurusan-jenazah.php?id=<?php echo $service['id']; ?>" class="btn-edit">View Details</a>
                    </div>
                <?php endforeach; ?>
                
                <div class="jenazah-actions">
                    <a href="edit-pengurusan-jenazah.php" class="btn-update">Request Service</a>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
/* Jenazah Page Specific Styles */
.jenazah-content {
    padding: 30px;
    min-height: 100%;
}

.page-title {
    font-size: 1.75rem;
    margin-bottom: 30px;
    color: #333;
    text-align: center;
}

.jenazah-container {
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

.jenazah-service {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

.jenazah-service-card {
    width: 100%;
    max-width: 570px;
    background-color: #f8e0c0;
    border-radius: 10px;
    padding: 15px 20px;
    display: flex;
    align-items: center;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.jenazah-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
}

.jenazah-icon i {
    color: var(--primary-color);
    font-size: 1.25rem;
}

.jenazah-name {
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

.jenazah-actions {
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