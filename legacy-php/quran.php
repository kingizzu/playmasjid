<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is in demo mode or logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page
    header('Location: login.php');
    exit;
}

// Sample Surah data
$surahs = [
    [
        'id' => 1,
        'name' => 'Al-Fatihah',
        'name_translation' => 'The Opener',
        'verse_count' => 7
    ],
    [
        'id' => 2,
        'name' => 'Al-Baqarah',
        'name_translation' => 'The Cow',
        'verse_count' => 286
    ],
    [
        'id' => 3,
        'name' => 'Ali-\'Imran',
        'name_translation' => 'Family of Imran',
        'verse_count' => 200
    ],
    [
        'id' => 4,
        'name' => 'An-Nisa',
        'name_translation' => 'A Women',
        'verse_count' => 176
    ],
    [
        'id' => 5,
        'name' => 'Al-Mai\'dah',
        'name_translation' => 'The Table Spread',
        'verse_count' => 120
    ]
];

// Al-Fatihah verses in Arabic
$fatihahVerses = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
الرَّحْمَٰنِ الرَّحِيمِ
مَالِكِ يَوْمِ الدِّينِ
إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ
اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ
صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ";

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
        <div class="quran-content">
            <h1 class="page-title">Manage Quran</h1>
            
            <div class="quran-container">
                <div class="quran-options">
                    <div class="search-container">
                        <span class="search-icon"><i class="fas fa-search"></i></span>
                        <input type="text" placeholder="Search Surah" class="search-surah">
                    </div>
                    
                    <div class="continue-reading">
                        <span class="quran-icon"><i class="fas fa-book-open"></i></span>
                        <span class="continue-text">Continue Reading</span>
                        <span class="surah-name">Al-Fatihah</span>
                    </div>
                    
                    <div class="surah-list">
                        <?php foreach ($surahs as $surah): ?>
                            <div class="surah-item">
                                <div class="surah-number"><?php echo $surah['id']; ?></div>
                                <div class="surah-info">
                                    <div class="surah-name"><?php echo $surah['name']; ?></div>
                                    <div class="surah-translation"><?php echo $surah['name_translation']; ?> · <?php echo $surah['verse_count']; ?> Verse</div>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
                
                <div class="quran-display">
                    <div class="current-surah-header">
                        <div class="bookmark-icon"><i class="fas fa-bookmark"></i></div>
                        <div class="surah-title">Al-Fatihah</div>
                    </div>
                    
                    <div class="quran-text">
                        <?php 
                        $lines = explode("\n", $fatihahVerses);
                        foreach ($lines as $index => $line): 
                            $ayah_number = $index + 1;
                        ?>
                            <div class="ayah">
                                <?php echo $line; ?>
                                <span class="ayah-number"><?php echo $ayah_number; ?></span>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <a href="edit-quran.php" class="btn-edit">Edit</a>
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

/* Quran Page Specific Styles */
.quran-content {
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

.quran-container {
    max-width: 950px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 30px;
}

.quran-options {
    background-color: #f8f8f8;
    border-radius: 10px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.search-container {
    position: relative;
}

.search-icon {
    position: absolute;
    left: 15px;
    top: 50%;
    transform: translateY(-50%);
    color: #777;
}

.search-surah {
    width: 100%;
    padding: 12px 20px 12px 40px;
    border-radius: 8px;
    border: 1px solid #ddd;
    font-size: 1rem;
}

.continue-reading {
    background-color: #F2A93B;
    color: white;
    border-radius: 8px;
    padding: 15px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.quran-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.continue-text {
    font-weight: 600;
}

.surah-name {
    font-weight: 500;
}

.surah-list {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.surah-item {
    background-color: #f9f5e8;
    border-radius: 8px;
    padding: 15px;
    display: flex;
    align-items: center;
    gap: 15px;
}

.surah-number {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background-color: #F2A93B;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
}

.surah-info {
    flex-grow: 1;
}

.surah-translation {
    font-size: 0.85rem;
    color: #777;
}

.quran-display {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.current-surah-header {
    background-color: #F2A93B;
    color: white;
    border-radius: 8px;
    padding: 15px 20px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.bookmark-icon {
    font-size: 1.2rem;
}

.surah-title {
    font-size: 1.2rem;
    font-weight: 600;
}

.quran-text {
    background-color: #fff;
    border: 2px solid #d4b66a;
    border-radius: 8px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    direction: rtl;
}

.ayah {
    font-size: 1.3rem;
    line-height: 2;
    position: relative;
    margin-bottom: 10px;
    padding-right: 30px;
}

.ayah-number {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: #f0f0f0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    color: #777;
    position: absolute;
    right: 0;
    top: 5px;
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
    .quran-container {
        gap: 20px;
    }
    
    .surah-item {
        padding: 10px;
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
    
    .ayah {
        font-size: 1.1rem;
    }
}
</style>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>