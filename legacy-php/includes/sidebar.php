<div class="dashboard-sidebar">
    <div class="logo-section">
        <div class="logo-link">
            <img src="assets/logo.svg" alt="E-MMKB" class="sidebar-logo">
            <span class="sidebar-brand">E-MMKB</span>
        </div>
    </div>
    <div class="sidebar-menu-container">
        <ul class="sidebar-menu">
            <li class="has-submenu <?php echo (strpos($_SERVER['PHP_SELF'], 'dashboard.php') !== false || strpos($_SERVER['PHP_SELF'], 'manage-profile.php') !== false || strpos($_SERVER['PHP_SELF'], 'my-infaq.php') !== false || strpos($_SERVER['PHP_SELF'], 'my-waqf.php') !== false || strpos($_SERVER['PHP_SELF'], 'my-kuliah.php') !== false || strpos($_SERVER['PHP_SELF'], 'pengurusan-jenazah.php') !== false) ? 'active' : ''; ?>">
                <a href="javascript:void(0);" class="toggle-submenu"><i class="fas fa-th-large"></i> <span>Dashboard</span> <i class="fas fa-chevron-down submenu-icon"></i></a>
                <ul class="submenu">
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'dashboard.php') !== false ? 'active' : ''; ?>">
                        <a href="dashboard.php"><i class="fas fa-tachometer-alt"></i> <span>Overview</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'manage-profile.php') !== false ? 'active' : ''; ?>">
                        <a href="manage-profile.php"><i class="fas fa-user"></i> <span>Profile</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'my-infaq.php') !== false ? 'active' : ''; ?>">
                        <a href="my-infaq.php"><i class="fas fa-hand-holding-heart"></i> <span>My Infaq</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'my-waqf.php') !== false ? 'active' : ''; ?>">
                        <a href="my-waqf.php"><i class="fas fa-gift"></i> <span>My Waqf</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'my-kuliah.php') !== false ? 'active' : ''; ?>">
                        <a href="my-kuliah.php"><i class="fas fa-graduation-cap"></i> <span>My Kuliah</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'pengurusan-jenazah.php') !== false ? 'active' : ''; ?>">
                        <a href="pengurusan-jenazah.php"><i class="fas fa-book"></i> <span>Pengurusan Jenazah</span></a>
                    </li>
                </ul>
            </li>
            <li class="has-submenu <?php echo (strpos($_SERVER['PHP_SELF'], 'features.php') !== false || strpos($_SERVER['PHP_SELF'], 'prayer-times.php') !== false || strpos($_SERVER['PHP_SELF'], 'quran.php') !== false || strpos($_SERVER['PHP_SELF'], 'dua.php') !== false || strpos($_SERVER['PHP_SELF'], 'activity.php') !== false || strpos($_SERVER['PHP_SELF'], 'zakat.php') !== false || strpos($_SERVER['PHP_SELF'], 'tasbih.php') !== false) ? 'active' : ''; ?>">
                <a href="javascript:void(0);" class="toggle-submenu"><i class="fas fa-list-alt"></i> <span>Features</span> <i class="fas fa-chevron-down submenu-icon"></i></a>
                <ul class="submenu">
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'prayer-times.php') !== false ? 'active' : ''; ?>">
                        <a href="prayer-times.php"><i class="fas fa-clock"></i> <span>Prayer Times</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'quran.php') !== false ? 'active' : ''; ?>">
                        <a href="quran.php"><i class="fas fa-quran"></i> <span>Quran</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'dua.php') !== false ? 'active' : ''; ?>">
                        <a href="dua.php"><i class="fas fa-pray"></i> <span>Dua'</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'activity.php') !== false ? 'active' : ''; ?>">
                        <a href="activity.php"><i class="fas fa-calendar-alt"></i> <span>Activity</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'zakat.php') !== false ? 'active' : ''; ?>">
                        <a href="zakat.php"><i class="fas fa-hand-holding-usd"></i> <span>Zakat</span></a>
                    </li>
                    <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'tasbih.php') !== false ? 'active' : ''; ?>">
                        <a href="tasbih.php"><i class="fas fa-prayer-beads"></i> <span>Tasbih</span></a>
                    </li>
                </ul>
            </li>
        </ul>
        
        <ul class="sidebar-menu bottom-menu">
            <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'contact-us.php') !== false ? 'active' : ''; ?>">
                <a href="contact-us.php"><i class="fas fa-envelope"></i> <span>Contact Us</span></a>
            </li>
            <li class="<?php echo strpos($_SERVER['PHP_SELF'], 'notifications.php') !== false ? 'active' : ''; ?>">
                <a href="notifications.php"><i class="fas fa-bell"></i> <span>Notification</span></a>
            </li>
            <li class="log-out-btn">
                <a href="logout.php"><span>Log Out</span></a>
            </li>
        </ul>
    </div>
</div>

<script>
// Automatically open submenu for active menu items
document.addEventListener('DOMContentLoaded', function() {
    let activeMenuItems = document.querySelectorAll('.sidebar-menu li.has-submenu.active');
    
    activeMenuItems.forEach(function(item) {
        let submenu = item.querySelector('.submenu');
        if (submenu) {
            submenu.style.maxHeight = submenu.scrollHeight + 'px';
        }
    });
});
</script>