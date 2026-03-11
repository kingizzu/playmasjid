<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is in demo mode or logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page
    header('Location: login.php');
    exit;
}

// Sample Dua categories
$duaCategories = [
    [
        'id' => 1,
        'name' => 'Before and After Sleep',
        'category' => 'Daily'
    ],
    [
        'id' => 2,
        'name' => 'Wudu\'',
        'category' => 'Prayer'
    ],
    [
        'id' => 3,
        'name' => 'Rainfall',
        'category' => 'Nature'
    ],
    [
        'id' => 4,
        'name' => 'Morning and Evening',
        'category' => 'Daily'
    ],
    [
        'id' => 5,
        'name' => 'Travel',
        'category' => 'Occasional'
    ]
];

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
        <div class="dua-content">
            <h1 class="page-title">Manage Dua'</h1>
            
            <div class="dua-container">
                <div class="dua-search-container">
                    <div class="search-box">
                        <div class="search-icon"><i class="fas fa-search"></i></div>
                        <input type="text" placeholder="Search Dua'" class="search-dua">
                    </div>
                    
                    <div class="dua-filters">
                        <button class="filter-btn active">Most Popular</button>
                        <button class="filter-btn">View Categories</button>
                    </div>
                </div>
                
                <div class="dua-list">
                    <?php foreach ($duaCategories as $dua): ?>
                        <div class="dua-item">
                            <div class="dua-name"><?php echo $dua['name']; ?></div>
                            <div class="dua-category"><?php echo $dua['category']; ?></div>
                        </div>
                    <?php endforeach; ?>
                </div>
                
                <div class="action-buttons">
                    <a href="edit-dua.php" class="btn-edit">Edit</a>
                    <a href="#" class="btn-update">Update</a>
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

.dashboard-main {
    flex-grow: 1;
    overflow-y: auto;
}

/* Dua Page Specific Styles */
.dua-content {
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

.dua-container {
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 30px;
}

.dua-search-container {
    background-color: #f8f8f8;
    border-radius: 10px;
    padding: 20px;
}

.search-box {
    position: relative;
    margin-bottom: 20px;
}

.search-icon {
    position: absolute;
    left: 15px;
    top: 50%;
    transform: translateY(-50%);
    color: #777;
}

.search-dua {
    width: 100%;
    padding: 12px 20px 12px 40px;
    border-radius: 8px;
    border: 1px solid #ddd;
    font-size: 1rem;
    background-color: #f0ebdf;
}

.dua-filters {
    display: flex;
    gap: 10px;
    justify-content: center;
}

.filter-btn {
    padding: 10px 20px;
    border-radius: 8px;
    border: none;
    background-color: #f0ebdf;
    color: #555;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s;
}

.filter-btn.active {
    background-color: #F2A93B;
    color: white;
}

.dua-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.dua-item {
    background-color: #f9f5e8;
    border-radius: 10px;
    padding: 20px;
    transition: all 0.3s;
    border-left: 3px solid #F2A93B;
}

.dua-item:hover {
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
}

.dua-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 5px;
}

.dua-category {
    font-size: 0.9rem;
    color: #777;
}

.action-buttons {
    display: flex;
    justify-content: space-between;
    width: 100%;
    margin-top: 20px;
}

.btn-edit, .btn-update {
    padding: 12px 30px;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 600;
    font-size: 1rem;
    transition: all 0.3s ease;
}

.btn-edit {
    background-color: #F2A93B;
    color: white;
}

.btn-update {
    background-color: #F2A93B;
    color: white;
}

.btn-edit:hover, .btn-update:hover {
    opacity: 0.9;
    transform: translateY(-2px);
}

/* Responsive adjustment */
@media (max-width: 768px) {
    .dua-filters {
        flex-direction: column;
    }
    
    .action-buttons {
        flex-direction: column;
        gap: 15px;
        align-items: center;
    }
    
    .btn-edit, .btn-update {
        width: 100%;
        text-align: center;
    }
}
</style>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>