<?php
include_once 'includes/db-connect.php';
session_start();

// Check if user is in demo mode or logged in
if (!isset($_SESSION['user_id']) && !isset($_SESSION['demo_mode'])) {
    // Redirect to login page
    header('Location: login.php');
    exit;
}

// Sample zakat categories
$zakatCategories = [
    'Zakat on Gold',
    'Zakat on Silver',
    'Zakat on Share',
    'Zakat on Money'
];

// Current selected category
$currentCategory = 'Zakat on Silver';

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
        <div class="zakat-content">
            <h1 class="page-title">Manage Zakat</h1>
            
            <div class="zakat-container">
                <div class="zakat-calculator">
                    <div class="zakat-selector">
                        <div class="selected-category">
                            <span>Select Category Zakat</span>
                            <span class="dropdown-icon"><i class="fas fa-chevron-down"></i></span>
                        </div>
                        <div class="category-dropdown">
                            <?php foreach ($zakatCategories as $category): ?>
                                <div class="category-option <?php echo ($category === $currentCategory) ? 'selected' : ''; ?>">
                                    <?php echo $category; ?>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    </div>
                    
                    <div class="zakat-form">
                        <div class="category-title"><?php echo $currentCategory; ?></div>
                        
                        <div class="zakat-inputs">
                            <div class="input-group">
                                <label for="silver-weight">Silver weight Gram</label>
                                <input type="text" id="silver-weight" name="silver-weight" class="zakat-input">
                            </div>
                            
                            <div class="input-group">
                                <label for="silver-price">Price of 1 Gram</label>
                                <input type="text" id="silver-price" name="silver-price" class="zakat-input">
                            </div>
                        </div>
                        
                        <div class="calculate-button">
                            <button class="btn-calculate">
                                Calculate
                                <i class="fas fa-calculator"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div class="zakat-result">
                        <div class="result-label">Amount of Zakat</div>
                        <div class="result-value">
                            <input type="text" class="zakat-amount-display" readonly>
                        </div>
                    </div>
                </div>
                
                <div class="action-buttons">
                    <a href="edit-zakat.php" class="btn-edit">Edit</a>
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

/* Zakat Page Specific Styles */
.zakat-content {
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

.zakat-container {
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 30px;
}

.zakat-calculator {
    background-color: #f8f8f8;
    border-radius: 10px;
    padding: 30px;
    display: flex;
    flex-direction: column;
    gap: 25px;
}

.zakat-selector {
    position: relative;
}

.selected-category {
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 50px;
    padding: 15px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
}

.dropdown-icon {
    color: #555;
}

.category-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 10px;
    margin-top: 5px;
    z-index: 100;
    overflow: hidden;
    display: none;
}

.zakat-selector:hover .category-dropdown {
    display: block;
}

.category-option {
    padding: 12px 20px;
    cursor: pointer;
    transition: all 0.2s;
}

.category-option:hover {
    background-color: #f9f5e8;
}

.category-option.selected {
    background-color: #f9f5e8;
}

.zakat-form {
    margin-top: 20px;
}

.category-title {
    font-size: 1.3rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 15px;
}

.zakat-inputs {
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin-bottom: 20px;
}

.input-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.input-group label {
    font-size: 0.95rem;
    color: #555;
}

.zakat-input {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 12px 15px;
    font-size: 1rem;
}

.calculate-button {
    display: flex;
    justify-content: flex-end;
}

.btn-calculate {
    background-color: #E95657;
    color: white;
    border: none;
    border-radius: 50px;
    padding: 10px 20px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-calculate:hover {
    background-color: #d4494a;
}

.zakat-result {
    margin-top: 30px;
}

.result-label {
    font-size: 1.1rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 10px;
    text-align: center;
}

.result-value {
    display: flex;
    justify-content: center;
}

.zakat-amount-display {
    width: 100%;
    max-width: 350px;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 12px 15px;
    font-size: 1rem;
    text-align: center;
    background-color: #f9f5e8;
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
    // Zakat calculator logic
    const silverWeightInput = document.getElementById('silver-weight');
    const silverPriceInput = document.getElementById('silver-price');
    const calculateButton = document.querySelector('.btn-calculate');
    const zakatAmountDisplay = document.querySelector('.zakat-amount-display');
    
    // Nisab value for silver (595 grams)
    const silverNisab = 595;
    
    // Calculate zakat on silver (2.5% of total value if above nisab)
    calculateButton.addEventListener('click', function() {
        const weight = parseFloat(silverWeightInput.value) || 0;
        const price = parseFloat(silverPriceInput.value) || 0;
        
        const totalValue = weight * price;
        
        // Check if total value meets nisab threshold
        if (weight >= silverNisab) {
            // Calculate zakat at 2.5%
            const zakatAmount = totalValue * 0.025;
            zakatAmountDisplay.value = zakatAmount.toFixed(2);
        } else {
            zakatAmountDisplay.value = "0.00 (Below Nisab)";
        }
    });
});
</script>

<script src="js/dashboard.js"></script>

<?php include_once 'includes/footer.php'; ?>