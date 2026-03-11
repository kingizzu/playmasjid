<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is in demo mode or logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page
    header('Location: login.php');
    exit;
}

// Sample activity data
$activities = [
    [
        'id' => 1,
        'title' => 'Friday Prayer',
        'date' => '12 May 2025',
        'time' => '1:00 PM - 2:30 PM',
        'location' => 'Main Prayer Hall',
        'description' => 'Weekly congregational prayer and khutbah.'
    ],
    [
        'id' => 2,
        'title' => 'Islamic Study Circle',
        'date' => '14 May 2025',
        'time' => '7:30 PM - 9:00 PM',
        'location' => 'Classroom 2',
        'description' => 'Weekly study of Islamic teachings and principles.'
    ],
    [
        'id' => 3,
        'title' => 'Quran Recitation Session',
        'date' => '16 May 2025',
        'time' => '8:00 PM - 9:30 PM',
        'location' => 'Classroom 1',
        'description' => 'Group Quran recitation and tajweed practice.'
    ],
    [
        'id' => 4,
        'title' => 'Community Iftar',
        'date' => '20 May 2025',
        'time' => '7:00 PM - 9:00 PM',
        'location' => 'Dining Hall',
        'description' => 'Community breaking of fast during Ramadan.'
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
        <div class="activity-content">
            <h1 class="page-title">Manage Activity</h1>
            
            <div class="activity-container">
                <div class="activity-calendar">
                    <div class="calendar-header">
                        <h2>Upcoming Activities</h2>
                        <div class="calendar-controls">
                            <button class="btn-control"><i class="fas fa-chevron-left"></i></button>
                            <span class="current-month">May 2025</span>
                            <button class="btn-control"><i class="fas fa-chevron-right"></i></button>
                        </div>
                    </div>
                    
                    <div class="activity-list">
                        <?php foreach ($activities as $activity): ?>
                            <div class="activity-card">
                                <div class="activity-date">
                                    <div class="date"><?php echo $activity['date']; ?></div>
                                    <div class="time"><?php echo $activity['time']; ?></div>
                                </div>
                                <div class="activity-details">
                                    <h3 class="activity-title"><?php echo $activity['title']; ?></h3>
                                    <div class="activity-location"><i class="fas fa-map-marker-alt"></i> <?php echo $activity['location']; ?></div>
                                    <p class="activity-description"><?php echo $activity['description']; ?></p>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <a href="edit-activity.php" class="btn-edit">Edit</a>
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

/* Activity Page Specific Styles */
.activity-content {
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

.activity-container {
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 30px;
}

.activity-calendar {
    background-color: #f8f8f8;
    border-radius: 10px;
    padding: 30px;
    display: flex;
    flex-direction: column;
    gap: 25px;
}

.calendar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.calendar-header h2 {
    font-size: 1.4rem;
    color: #333;
    margin: 0;
}

.calendar-controls {
    display: flex;
    align-items: center;
    gap: 15px;
}

.btn-control {
    background: none;
    border: 1px solid #ddd;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-control:hover {
    background-color: #f0f0f0;
}

.current-month {
    font-weight: 600;
    color: #555;
}

.activity-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.activity-card {
    background-color: #fff;
    border-radius: 8px;
    padding: 20px;
    display: flex;
    gap: 20px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
    transition: all 0.3s;
}

.activity-card:hover {
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
}

.activity-date {
    min-width: 120px;
    border-right: 1px solid #eee;
    padding-right: 15px;
}

.activity-date .date {
    font-weight: 600;
    color: #333;
    margin-bottom: 5px;
}

.activity-date .time {
    font-size: 0.9rem;
    color: #666;
}

.activity-details {
    flex-grow: 1;
}

.activity-title {
    font-size: 1.1rem;
    color: #333;
    margin-top: 0;
    margin-bottom: 10px;
}

.activity-location {
    font-size: 0.9rem;
    color: #777;
    margin-bottom: 10px;
}

.activity-location i {
    color: #F2A93B;
    margin-right: 5px;
}

.activity-description {
    color: #555;
    font-size: 0.95rem;
    margin: 0;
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
    .calendar-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
    }
    
    .activity-card {
        flex-direction: column;
        gap: 15px;
    }
    
    .activity-date {
        border-right: none;
        border-bottom: 1px solid #eee;
        padding-right: 0;
        padding-bottom: 10px;
        width: 100%;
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