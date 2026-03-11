# E-MMKB Islamic Center Website - VS Code Setup Guide

This guide will help you set up the E-MMKB Islamic Center Website project in VS Code.

## Prerequisites

1. Install [Visual Studio Code](https://code.visualstudio.com/)
2. Install [PHP](https://www.php.net/downloads.php) (PHP 7.4 or higher recommended)
3. Install [XAMPP](https://www.apachefriends.org/index.html) or [WAMP](https://www.wampserver.com/) for Windows, [MAMP](https://www.mamp.info/) for Mac, or [LAMP](https://ubuntu.com/server/docs/lamp-applications) for Linux
4. Install [Git](https://git-scm.com/downloads) (optional, for version control)

## Project Setup

### Option 1: Using the ZIP File

1. Download the project ZIP file
2. Extract the ZIP file into your web server's document root folder:
   - For XAMPP: `C:\xampp\htdocs\e-mmkb`
   - For WAMP: `C:\wamp\www\e-mmkb`
   - For MAMP: `/Applications/MAMP/htdocs/e-mmkb`
   - For LAMP: `/var/www/html/e-mmkb`

### Option 2: Clone from Git Repository (if available)

```bash
# Navigate to your web server's document root folder
cd /path/to/your/document/root

# Clone the repository
git clone https://github.com/your-username/e-mmkb.git
```

## Database Setup

1. Start your MySQL server through XAMPP/WAMP/MAMP/LAMP
2. Open phpMyAdmin (usually at http://localhost/phpmyadmin/)
3. Create a new database named `e_mmkb`
4. Import the database structure from the `db-setup.sql` file:
   - Click on the newly created `e_mmkb` database
   - Click the "Import" tab
   - Click "Choose File" and select the `db-setup.sql` file from the project
   - Click "Go" to import the database structure

## Configure Database Connection

1. Open the project in VS Code
2. Navigate to `includes/db-connect.php`
3. Update the database connection parameters if necessary:

```php
$host = 'localhost';
$db   = 'e_mmkb';
$user = 'root';          // Default for XAMPP/WAMP/MAMP
$pass = '';              // Default password for XAMPP/WAMP (might be 'root' for MAMP)
$charset = 'utf8mb4';
```

## Running the Project

### Method 1: Using Built-in PHP Server

1. Open a terminal in VS Code (Terminal > New Terminal)
2. Navigate to the project root directory (if not already there)
3. Start the PHP built-in web server:

```bash
php -S localhost:5000
```

4. Open your browser and visit `http://localhost:5000`

### Method 2: Using XAMPP/WAMP/MAMP/LAMP

1. Start Apache and MySQL from your XAMPP/WAMP/MAMP/LAMP control panel
2. Open your browser and visit:
   - `http://localhost/e-mmkb` (If installed directly in the document root)
   - `http://localhost/path/to/e-mmkb` (If installed in a subdirectory)

## VS Code Extensions Recommendations

For better PHP development experience, install these VS Code extensions:

1. PHP Intelephense
2. PHP Debug
3. PHP IntelliSense
4. PHP DocBlocker
5. HTML CSS Support
6. JavaScript (ES6) code snippets
7. Live Server (for static HTML/CSS/JS development)

## Troubleshooting

### Database Connection Issues

- Verify that MySQL server is running
- Check the database credentials in `includes/db-connect.php`
- Ensure the `e_mmkb` database exists

### File Permission Issues (Linux/Mac)

If you encounter permission issues, set appropriate permissions:

```bash
chmod -R 755 /path/to/e-mmkb
chmod -R 777 /path/to/e-mmkb/assets/kuliah  # For upload functionality
```

### URL Rewriting (Optional)

If you want to use clean URLs without .php extension, create an `.htaccess` file in the project root with:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^([^\.]+)$ $1.php [NC,L]
```

## Project Structure

- `assets/`: Contains images, icons, and SVGs
- `css/`: Contains CSS stylesheets
- `includes/`: Contains reusable PHP components
- `js/`: Contains JavaScript files
- `*.php`: Main page files

## Key Features

1. User authentication system
2. Prayer times with dynamic calculations
3. Qibla direction finder
4. Dashboard for managing Islamic activities
5. Waqf, Infaq, and Kuliah management
6. Pengurusan Jenazah (Funeral Management) service
7. Dua' collection
8. Tasbih counter
9. Responsive design for mobile and desktop

## Support and Contribution

For any issues or questions, contact the development team or create an issue on the project repository.