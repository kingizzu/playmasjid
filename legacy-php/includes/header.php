<?php
// Start session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>E-MMKB - Islamic Center</title>
    
    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- Custom CSS -->
    <link rel="stylesheet" href="css/style.css">
    
    <!-- Favicon -->
    <link rel="shortcut icon" href="assets/mosque-icon.svg" type="image/x-icon">
</head>
<body>
    <header class="main-header">
        <nav class="navbar navbar-expand-lg">
            <div class="container">
                <a class="navbar-brand" href="index.php">
                    <div class="logo-container d-flex align-items-center">
                        <img src="assets/logo.svg" alt="E-MMKB Logo" class="logo me-2">
                        <span class="logo-text">E-MMKB</span>
                    </div>
                </a>
                
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav me-auto">
                        <li class="nav-item">
                            <a class="nav-link" href="index.php">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="about.php">About E-MMKB</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="qibla.php">Qibla Direction</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="next-prayer.php">Next Prayer</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="dashboard.php">Dashboard</a>
                        </li>
                    </ul>
                    
                    <div class="d-flex">
                        <form class="search-form d-flex me-2">
                            <input class="form-control me-2" type="search" placeholder="Search here" aria-label="Search">
                            <button class="btn search-btn" type="submit">
                                <i class="fas fa-search"></i>
                            </button>
                        </form>
                        
                        <div class="auth-buttons">
                            <?php if (isset($_SESSION['user_id'])): ?>
                                <div class="user-profile-header">
                                    <div class="dropdown">
                                        <button class="btn user-menu-btn dropdown-toggle" type="button" id="userDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                            <?php if (isset($_SESSION['is_admin']) && $_SESSION['is_admin']): ?>
                                                <span class="user-role">Admin</span>
                                            <?php endif; ?>
                                            <span class="user-name"><?php echo htmlspecialchars($_SESSION['username']); ?></span>
                                            <div class="user-avatar">
                                                <i class="fas fa-user-circle"></i>
                                            </div>
                                        </button>
                                        <ul class="dropdown-menu" aria-labelledby="userDropdown">
                                            <li><a class="dropdown-item" href="dashboard.php"><i class="fas fa-tachometer-alt me-2"></i>Dashboard</a></li>
                                            <li><a class="dropdown-item" href="manage-profile.php"><i class="fas fa-user me-2"></i>My Profile</a></li>
                                            <?php if (isset($_SESSION['is_admin']) && $_SESSION['is_admin']): ?>
                                                <li><a class="dropdown-item" href="admin/dashboard.php"><i class="fas fa-cog me-2"></i>Admin Dashboard</a></li>
                                            <?php endif; ?>
                                            <li><hr class="dropdown-divider"></li>
                                            <li><a class="dropdown-item" href="logout.php"><i class="fas fa-sign-out-alt me-2"></i>Log Out</a></li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <style>
                                .user-profile-header {
                                    display: flex;
                                    align-items: center;
                                }
                                
                                .user-menu-btn {
                                    background-color: transparent;
                                    border: none;
                                    display: flex;
                                    align-items: center;
                                    padding: 0;
                                    color: white;
                                }
                                
                                .user-name {
                                    margin-right: 10px;
                                    font-weight: 500;
                                }
                                
                                .user-role {
                                    background-color: rgba(255, 255, 255, 0.2);
                                    color: white;
                                    padding: 2px 8px;
                                    border-radius: 12px;
                                    font-size: 0.8rem;
                                    margin-right: 10px;
                                }
                                
                                .user-avatar {
                                    width: 36px;
                                    height: 36px;
                                    background-color: white;
                                    border-radius: 50%;
                                    display: flex;
                                    align-items: center;
                                    justify-content: center;
                                }
                                
                                .user-avatar i {
                                    color: var(--primary-color);
                                    font-size: 1.5rem;
                                }
                                </style>
                            <?php else: ?>
                                <a href="login.php" class="btn login-btn">Log In</a>
                                <a href="signup.php" class="btn signup-btn">Sign Up</a>
                            <?php endif; ?>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    </header>
    <main>
