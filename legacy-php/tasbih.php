<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is in demo mode or logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page
    header('Location: login.php');
    exit;
}

// Sample tasbih phrases
$tasbihPhrases = [
    'سُبْحَانَ اللّهِ',   // Subhan Allah
    'الْحَمْدُ لِلَّهِ',  // Alhamdulillah
    'اللَّهُ أَكْبَرُ',   // Allahu Akbar
    'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',  // La ilaha illallah
    'أَسْتَغْفِرُ اللّهَ'  // Astaghfirullah
];

// Current tasbih phrase (first by default)
$currentTasbih = $tasbihPhrases[0];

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
        <div class="tasbih-content">
            <h1 class="page-title">Manage Tasbih</h1>
            
            <div class="tasbih-container">
                <div class="tasbih-counter-container">
                    <div class="counter-display">
                        <div class="counter-item">
                            <div class="counter-value">0</div>
                            <div class="counter-label">Round</div>
                        </div>
                        <div class="counter-item">
                            <div class="counter-value">0</div>
                            <div class="counter-label">Beads</div>
                        </div>
                    </div>
                    
                    <div class="reset-button">
                        <button class="btn-reset">
                            <i class="fas fa-sync-alt"></i>
                        </button>
                    </div>
                    
                    <div class="tasbih-phrase">
                        <?php echo $currentTasbih; ?>
                    </div>
                    
                    <div class="tasbih-controls">
                        <button class="btn-prev">
                            <i class="fas fa-arrow-left"></i>
                        </button>
                        <button class="btn-next">
                            <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                    
                    <div class="tasbih-tap">
                        <button class="btn-tap">
                            <span class="tap-text">Tap me</span>
                            <span class="tap-icon">
                                <i class="fas fa-hand-pointer"></i>
                            </span>
                        </button>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <a href="edit-tasbih.php" class="btn-edit">Edit</a>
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

/* Tasbih Page Specific Styles */
.tasbih-content {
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

.tasbih-container {
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 30px;
}

.tasbih-counter-container {
    background-color: #f8f8f8;
    border-radius: 10px;
    padding: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 25px;
}

.counter-display {
    display: flex;
    justify-content: center;
    gap: 50px;
}

.counter-item {
    background-color: #a67c52;
    color: white;
    border-radius: 30px;
    padding: 15px 25px;
    text-align: center;
    min-width: 100px;
}

.counter-item:nth-child(2) {
    background-color: #e9e1d6;
    color: #a67c52;
}

.counter-value {
    font-size: 2rem;
    font-weight: 600;
}

.counter-label {
    font-size: 0.9rem;
}

.reset-button {
    margin: 10px 0;
}

.btn-reset {
    background: none;
    border: none;
    font-size: 1.5rem;
    color: #555;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-reset:hover {
    color: #333;
    transform: rotate(180deg);
}

.tasbih-phrase {
    background-color: #f9f5e8;
    border-radius: 8px;
    padding: 20px 40px;
    font-size: 1.8rem;
    text-align: center;
    width: 100%;
    max-width: 450px;
    direction: rtl;
}

.tasbih-controls {
    display: flex;
    justify-content: space-between;
    width: 100%;
    max-width: 450px;
}

.btn-prev, .btn-next {
    border: 1px solid #ddd;
    background: none;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-prev:hover, .btn-next:hover {
    background-color: #f0f0f0;
}

.tasbih-tap {
    display: flex;
    justify-content: center;
    width: 100%;
}

.btn-tap {
    background-color: #a67c52;
    color: white;
    border: none;
    border-radius: 50%;
    width: 100px;
    height: 100px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s;
    font-weight: 600;
}

.tap-text {
    transform: rotate(-10deg);
    margin-bottom: 5px;
}

.tap-icon {
    font-size: 1.2rem;
}

.btn-tap:hover {
    transform: scale(1.05);
}

.btn-tap:active {
    transform: scale(0.98);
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
    .counter-display {
        gap: 20px;
    }
    
    .tasbih-phrase {
        font-size: 1.5rem;
        padding: 15px 25px;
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

<script>
document.addEventListener('DOMContentLoaded', function() {
    // Tasbih counter logic
    let beadsCount = 0;
    let roundCount = 0;
    
    // Get elements
    const beadsDisplay = document.querySelector('.counter-item:nth-child(2) .counter-value');
    const roundDisplay = document.querySelector('.counter-item:nth-child(1) .counter-value');
    const resetButton = document.querySelector('.btn-reset');
    const tapButton = document.querySelector('.btn-tap');
    
    // Tasbih phrases
    const tasbihPhrases = [
        'سُبْحَانَ اللّهِ',   // Subhan Allah
        'الْحَمْدُ لِلَّهِ',  // Alhamdulillah
        'اللَّهُ أَكْبَرُ',   // Allahu Akbar
        'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',  // La ilaha illallah
        'أَسْتَغْفِرُ اللّهَ'  // Astaghfirullah
    ];
    
    let currentPhraseIndex = 0;
    const tasbihPhraseElement = document.querySelector('.tasbih-phrase');
    const prevButton = document.querySelector('.btn-prev');
    const nextButton = document.querySelector('.btn-next');
    
    // Tap button event
    tapButton.addEventListener('click', function() {
        beadsCount++;
        
        // If beads count reaches 33, reset and increment round
        if (beadsCount > 33) {
            beadsCount = 1;
            roundCount++;
        }
        
        // Update displays
        beadsDisplay.textContent = beadsCount;
        roundDisplay.textContent = roundCount;
    });
    
    // Reset button event
    resetButton.addEventListener('click', function() {
        beadsCount = 0;
        roundCount = 0;
        
        // Update displays
        beadsDisplay.textContent = beadsCount;
        roundDisplay.textContent = roundCount;
    });
    
    // Previous phrase button
    prevButton.addEventListener('click', function() {
        currentPhraseIndex = (currentPhraseIndex - 1 + tasbihPhrases.length) % tasbihPhrases.length;
        tasbihPhraseElement.textContent = tasbihPhrases[currentPhraseIndex];
    });
    
    // Next phrase button
    nextButton.addEventListener('click', function() {
        currentPhraseIndex = (currentPhraseIndex + 1) % tasbihPhrases.length;
        tasbihPhraseElement.textContent = tasbihPhrases[currentPhraseIndex];
    });
});
</script>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>