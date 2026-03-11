<?php
include_once 'includes/db-connect.php';

// Start session if not already started
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Initialize variables
$username = '';
$password = '';
$error = '';
$success = '';

// Check if form was submitted
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';
    
    // Validate form data
    if (empty($username)) {
        $error = 'Please enter your username';
    } elseif (empty($password)) {
        $error = 'Please enter your password';
    } else {
        // Check login credentials and redirect to dashboard
        if ($username === 'admin' && $password === 'admin123') {
            // Set session variables for logged in user
            $_SESSION['user_id'] = 1;
            $_SESSION['username'] = 'admin';
            $_SESSION['is_admin'] = true;
            
            // Redirect to dashboard immediately
            header('Location: dashboard.php');
            exit;
        } else {
            $error = 'Invalid username or password';
        }
    }
}

// Include header after all potential redirects
include_once 'includes/header.php';
?>

<!-- Login Section -->
<section class="login-section">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-md-6">
                <div class="login-card">
                    <div class="login-header">
                        <h2>Log In to E-MMKB</h2>
                    </div>
                    <div class="login-body">
                        <?php if (!empty($error)): ?>
                            <div class="alert alert-danger"><?php echo $error; ?></div>
                        <?php endif; ?>
                        
                        <?php if (!empty($success)): ?>
                            <div class="alert alert-success"><?php echo $success; ?></div>
                        <?php endif; ?>
                        
                        <form method="post" action="login.php" class="login-form">
                            <div class="mb-3">
                                <label for="username" class="form-label">Username</label>
                                <div class="input-group">
                                    <span class="input-group-text"><i class="fas fa-user"></i></span>
                                    <input type="text" class="form-control" id="username" name="username" value="<?php echo htmlspecialchars($username); ?>">
                                </div>
                            </div>
                            <div class="mb-3">
                                <label for="password" class="form-label">Password</label>
                                <div class="input-group">
                                    <span class="input-group-text"><i class="fas fa-lock"></i></span>
                                    <input type="password" class="form-control" id="password" name="password">
                                </div>
                            </div>
                            <div class="mb-3 form-check">
                                <input type="checkbox" class="form-check-input" id="remember-me" name="remember-me">
                                <label class="form-check-label" for="remember-me">Remember me</label>
                            </div>
                            <div class="d-grid gap-2 mb-3">
                                <button type="submit" class="btn btn-primary">Log In</button>
                            </div>
                            <div class="text-center">
                                <p>Don't have an account? <a href="signup.php">Sign Up</a></p>
                                <p><a href="forgot-password.php">Forgot Password?</a></p>
                                <p class="mt-3"><a href="dashboard.php" class="btn btn-outline-secondary btn-sm">View Dashboard Demo</a></p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<style>
.login-section {
    padding: 60px 0;
    background-color: #f9f9f9;
    min-height: calc(100vh - 76px - 350px); /* Adjust for header and footer height */
}

.login-card {
    background-color: white;
    border-radius: var(--border-radius);
    box-shadow: 0 5px 15px var(--shadow-color);
    overflow: hidden;
    margin-bottom: 30px;
}

.login-header {
    background-color: var(--primary-color);
    color: var(--text-color);
    padding: 20px;
    text-align: center;
}

.login-body {
    padding: 30px;
}

.login-form .input-group-text {
    background-color: var(--primary-color);
    color: var(--text-color);
    border-color: var(--primary-color);
}

.login-form .btn-primary {
    background-color: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-color);
    padding: 10px 0;
    font-weight: 600;
}

.login-form .btn-primary:hover {
    background-color: var(--primary-dark);
    border-color: var(--primary-dark);
    color: white;
}
</style>

<?php include_once 'includes/footer.php'; ?>