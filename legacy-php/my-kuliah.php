<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is in demo mode or logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page
    header('Location: login.php');
    exit;
}

// Sample kuliah data (in a real app, this would come from the database)
$kuliahFeature = [
    'id' => 1,
    'title' => 'KULIAH DHUHA',
    'subtitle' => 'CINTA SUNNAH RASYULLAH',
    'date' => '31 OKTOBER 2024',
    'image' => 'assets/kuliah/kuliah-dhuha.jpg',
    'ustaz' => 'Ustaz Azhar Idrus',
    'location' => 'Masjid E-MMKB',
    'time' => '10:00 AM - 12:00 PM'
];

$kuliahCategories = [
    [
        'id' => 1,
        'name' => 'KELAS TAFAQQUH',
        'image' => 'assets/kuliah/kelas-tafaqquh.jpg',
        'link' => '#',
        'ustaz' => 'Ustaz Ahmad Dasuki',
        'schedule' => 'Every Saturday, 8:00 AM'
    ],
    [
        'id' => 2,
        'name' => 'KULIAH SUBUH',
        'image' => 'assets/kuliah/kuliah-subuh.jpg',
        'link' => '#',
        'ustaz' => 'Ustaz Muhammad Hafiz',
        'schedule' => 'Daily, After Subh Prayer'
    ],
    [
        'id' => 3,
        'name' => 'KULIAH MAGHRIB',
        'image' => 'assets/kuliah/kuliah-maghrib.jpg',
        'link' => '#',
        'ustaz' => 'Ustaz Abdullah',
        'schedule' => 'Daily, After Maghrib Prayer'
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
        <div class="kuliah-content">
            <h1 class="page-title">Manage My Kuliah</h1>
            
            <div class="kuliah-container">
                <!-- Coming Soon Banner -->
                <div class="coming-soon-banner">
                    <span>coming soon</span>
                </div>
                
                <!-- Featured Kuliah -->
                <div class="featured-kuliah">
                    <div class="featured-kuliah-poster">
                        <img src="<?php echo $kuliahFeature['image']; ?>" alt="<?php echo $kuliahFeature['title']; ?>">
                    </div>
                    <div class="featured-kuliah-info">
                        <h2><?php echo $kuliahFeature['title']; ?></h2>
                        <p class="subtitle"><?php echo $kuliahFeature['subtitle']; ?></p>
                        <p class="date"><?php echo $kuliahFeature['date']; ?></p>
                    </div>
                </div>
                
                <!-- Kuliah Categories -->
                <div class="kuliah-categories">
                    <?php foreach ($kuliahCategories as $index => $category): ?>
                        <div class="kuliah-category">
                            <div class="kuliah-card">
                                <img src="<?php echo $category['image']; ?>" alt="<?php echo $category['name']; ?>">
                                <h3><?php echo $category['name']; ?></h3>
                            </div>
                            <div class="kuliah-actions">
                                <a href="<?php echo $category['link']; ?>" class="btn-link">Link</a>
                                <a href="edit-kuliah.php?id=<?php echo $category['id']; ?>" class="btn-edit">Edit</a>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
                
                <!-- Update Button -->
                <div class="kuliah-update-action">
                    <a href="update-kuliah.php" class="btn-update">Update</a>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
/* Kuliah Page Specific Styles */
.kuliah-content {
    padding: 30px;
    min-height: 100%;
}

.page-title {
    font-size: 1.75rem;
    margin-bottom: 30px;
    color: #333;
    text-align: center;
}

.kuliah-container {
    background-color: rgba(245, 245, 245, 0.92);
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    position: relative;
}

.coming-soon-banner {
    position: absolute;
    top: 70px;
    width: 100%;
    text-align: center;
    z-index: 1;
}

.coming-soon-banner span {
    font-family: 'Brush Script MT', cursive;
    font-size: 2rem;
    color: #8B6914;
    display: inline-block;
    transform: rotate(-5deg);
    text-shadow: 1px 1px 2px rgba(0,0,0,0.2);
}

.featured-kuliah {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    width: 100%;
    max-width: 500px;
}

.featured-kuliah-poster {
    width: 100%;
    max-width: 300px;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.featured-kuliah-poster img {
    width: 100%;
    height: auto;
    display: block;
}

.featured-kuliah-info {
    text-align: center;
}

.featured-kuliah-info h2 {
    font-size: 1.5rem;
    color: #333;
    margin-bottom: 5px;
}

.subtitle {
    color: #555;
    margin-bottom: 5px;
}

.date {
    font-weight: bold;
    color: #333;
}

.kuliah-categories {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
    width: 100%;
}

.kuliah-category {
    width: calc(33.33% - 20px);
    min-width: 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

.kuliah-card {
    background-color: #fff;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
    text-align: center;
    width: 100%;
}

.kuliah-card img {
    width: 100%;
    height: auto;
    display: block;
}

.kuliah-card h3 {
    font-size: 1rem;
    padding: 10px;
    margin: 0;
    background-color: #F2A93B;
    color: white;
}

.kuliah-actions {
    display: flex;
    gap: 10px;
    justify-content: center;
}

.btn-link, .btn-edit {
    background-color: #333;
    color: white;
    border: none;
    padding: 5px 15px;
    border-radius: 5px;
    font-weight: 600;
    text-align: center;
    transition: all 0.3s;
    text-decoration: none;
    font-size: 0.9rem;
}

.btn-link {
    background-color: #333;
}

.btn-edit {
    background-color: #F2A93B;
}

.btn-link:hover, .btn-edit:hover {
    transform: translateY(-2px);
    color: white;
}

.btn-link:hover {
    background-color: #222;
}

.btn-edit:hover {
    background-color: #E19220;
}

.kuliah-update-action {
    margin-top: 20px;
}

.btn-update {
    background-color: #F2A93B;
    color: white;
    border: none;
    padding: 10px 30px;
    border-radius: 5px;
    font-weight: 600;
    text-align: center;
    transition: all 0.3s;
    text-decoration: none;
}

.btn-update:hover {
    background-color: #E19220;
    transform: translateY(-2px);
    color: white;
}

/* Responsive adjustment */
@media (max-width: 768px) {
    .kuliah-categories {
        flex-direction: column;
        align-items: center;
    }
    
    .kuliah-category {
        width: 100%;
        max-width: 300px;
    }
}
</style>

<!-- Create a folder for kuliah images if it doesn't exist -->
<?php
if (!file_exists('assets/kuliah')) {
    mkdir('assets/kuliah', 0777, true);
}
?>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>