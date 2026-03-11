<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is in demo mode or logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page
    header('Location: login.php');
    exit;
}

// Sample prayer times data
$prayerTimes = [
    'imsak' => '4:30 am',
    'fajr' => '6:05 am',
    'sunrise' => '7:19 am',
    'dzuhur' => '1:14 pm',
    'asr' => '4:30 pm',
    'maghrib' => '7:18 pm',
    'isha' => '8:45 pm'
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
        <div class="prayer-times-content">
            <h1 class="page-title">Manage Prayer Times</h1>
            
            <div class="prayer-times-container">
                <div class="current-time">
                    <div class="time">08:30</div>
                    <div class="date">08 MARCH, 2022</div>
                </div>
                
                <div class="prayer-card">
                    <div class="prayer-card-header">
                        <div class="rating">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <h2>Prayer Times</h2>
                    </div>
                    
                    <div class="prayer-times-list">
                        <div class="prayer-time-item">
                            <div class="prayer-name">IMSAK</div>
                            <div class="prayer-time"><?php echo htmlspecialchars($prayerTimes['imsak'], ENT_QUOTES, 'UTF-8'); ?></div>
                            <div class="sound-icon"><i class="fas fa-volume-up"></i></div>
                        </div>
                        <div class="prayer-time-item">
                            <div class="prayer-name">FAJR</div>
                            <div class="prayer-time"><?php echo htmlspecialchars($prayerTimes['fajr'], ENT_QUOTES, 'UTF-8'); ?></div>
                            <div class="sound-icon"><i class="fas fa-volume-up"></i></div>
                        </div>
                        <div class="prayer-time-item">
                            <div class="prayer-name">SUNRISE</div>
                            <div class="prayer-time"><?php echo htmlspecialchars($prayerTimes['sunrise'], ENT_QUOTES, 'UTF-8'); ?></div>
                            <div class="sound-icon"><i class="fas fa-volume-up"></i></div>
                        </div>
                        <div class="prayer-time-item">
                            <div class="prayer-name">DZUHUR</div>
                            <div class="prayer-time"><?php echo htmlspecialchars($prayerTimes['dzuhur'], ENT_QUOTES, 'UTF-8'); ?></div>
                            <div class="sound-icon"><i class="fas fa-volume-up"></i></div>
                        </div>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <a href="edit-prayer-times.php" class="btn-edit">Edit</a>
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

/* Prayer Times Page Specific Styles */
.prayer-times-content {
    padding: 30px;
    min-height: 100%;
}

.page-title {
    font-size: 1.75rem;
    margin-bottom: 30px;
    color: #333;
    text-align: center;
}

.prayer-times-container {
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
}

.current-time {
    text-align: center;
    padding: 20px 0;
}

.current-time .time {
    font-size: 5rem;
    font-weight: 300;
    color: #333;
    line-height: 1;
}

.current-time .date {
    font-size: 1rem;
    color: #555;
    margin-top: 10px;
    letter-spacing: 1px;
}

.prayer-card {
    background-color: #f8f8f8;
    border-radius: 300px 300px 0 0;
    padding: 30px;
    width: 100%;
    max-width: 600px;
    text-align: center;
    overflow: hidden;
    position: relative;
}

.prayer-card-header {
    margin-bottom: 30px;
}

.rating {
    margin-bottom: 15px;
}

.rating i {
    color: #333;
    margin: 0 2px;
}

.prayer-card h2 {
    font-size: 1.8rem;
    font-weight: 500;
    color: #333;
}

.prayer-times-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
    padding: 0 20px;
}

.prayer-time-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
}

.prayer-name {
    font-weight: 600;
    color: #333;
    font-size: 1.1rem;
    text-align: left;
    width: 33%;
}

.prayer-time {
    font-size: 1.1rem;
    color: #555;
    width: 33%;
    text-align: center;
}

.sound-icon {
    width: 33%;
    text-align: right;
}

.sound-icon i {
    color: #555;
    font-size: 1.1rem;
}

.action-buttons {
    display: flex;
    justify-content: space-between;
    width: 100%;
    max-width: 600px;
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
    .current-time .time {
        font-size: 4rem;
    }
    
    .prayer-card {
        border-radius: 150px 150px 0 0;
        padding: 25px 15px;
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

@media (max-width: 480px) {
    .current-time .time {
        font-size: 3rem;
    }
    
    .prayer-card {
        border-radius: 100px 100px 0 0;
        padding: 20px 10px;
    }
    
    .prayer-time-item {
        flex-direction: column;
        gap: 5px;
        align-items: center;
        border-bottom: 1px solid #eee;
        padding-bottom: 15px;
    }
    
    .prayer-name, .prayer-time, .sound-icon {
        width: 100%;
        text-align: center;
    }
}
</style>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>