# E-MMKB - Islamic Community Platform

E-MMKB is an innovative Islamic community platform designed to enhance digital mosque services and community connectivity.

## Features

- Prayer times information
- Qibla direction finder
- Mosque location services
- Islamic events calendar
- User dashboard with management features:
  - Profile management
  - Infaq (charity) management
  - Waqf management
  - Kuliah management
  - Pengurusan Jenazah services

## Setup Instructions

### Option 1: Using XAMPP

#### Prerequisites
- [XAMPP](https://www.apachefriends.org/download.html) installed on your computer
- Basic knowledge of PHP and MySQL

#### Installation Steps

1. **Clone or download the repository**

2. **Copy the project files to your XAMPP htdocs folder**
   - Place all the files in a folder inside the `htdocs` directory (e.g., `C:\xampp\htdocs\e-mmkb` or `/opt/lampp/htdocs/e-mmkb`)

3. **Start XAMPP services**
   - Start Apache and MySQL services from the XAMPP control panel

4. **Create the database**
   - Open a web browser and go to `http://localhost/phpmyadmin`
   - Create a new database named `e_mmkb` with character set `utf8mb4` and collation `utf8mb4_unicode_ci`
   - Alternatively, you can run the included `db-setup.sql` script in phpMyAdmin:
     1. Select the SQL tab
     2. Copy and paste the contents of `db-setup.sql` into the SQL query area
     3. Click "Go" to execute

5. **Configure the database connection (if needed)**
   - The default configuration in `includes/db-connect.php` is set up for XAMPP with:
     - Host: localhost
     - Database: e_mmkb
     - Username: root
     - Password: [empty]
   - If your XAMPP setup uses different credentials, update these values in `includes/db-connect.php`

6. **Access the application**
   - Open your web browser and navigate to `http://localhost/e-mmkb` (or whatever folder name you used)
   - The homepage should now be accessible

### Option 2: Using VS Code with PHP Server

#### Prerequisites
- [Visual Studio Code](https://code.visualstudio.com/) installed
- [PHP](https://www.php.net/downloads.php) (PHP 7.4 or higher) installed and in your PATH
- MySQL server (can be from XAMPP/WAMP/MAMP installation)
- [PHP Server extension](https://marketplace.visualstudio.com/items?itemName=brapifra.phpserver) for VS Code (optional but recommended)

#### Installation Steps

1. **Clone or download the repository**

2. **Open the project folder in VS Code**
   - Go to File > Open Folder and select the project folder

3. **Set up the database**
   - Start your MySQL server
   - Create a database named `e_mmkb` with character set `utf8mb4` and collation `utf8mb4_unicode_ci`
   - Import the `db-setup.sql` file into your database using a tool like phpMyAdmin or MySQL Workbench

4. **Configure the database connection (if needed)**
   - Update the database connection parameters in `includes/db-connect.php` if necessary

5. **Start the PHP server**
   - Option 1: Using PHP Server extension
     - Right-click on `index.php` and select "PHP Server: Serve project" 
   - Option 2: Using terminal
     - Open a terminal in VS Code (Terminal > New Terminal)
     - Run `php -S localhost:5000` to start the built-in PHP server
   - The site will open in your default browser at `http://localhost:5000` (or other port)

For more detailed VS Code setup instructions, see the [VS_CODE_SETUP_GUIDE.md](VS_CODE_SETUP_GUIDE.md) file.

### Default Admin Login
- Username: admin
- Password: admin123
- **Important**: Change this password immediately for security purposes

## Directory Structure

```
e-mmkb/
│
├── assets/           # Images, SVGs, and static assets
├── includes/         # PHP include files (database, functions)
├── js/               # JavaScript files
├── css/              # CSS stylesheets
├── *.php             # Main PHP pages
└── db-setup.sql      # Database setup script
```

## Technologies Used

- PHP 7.4+
- MySQL 5.7+
- HTML5
- CSS3
- JavaScript
- Font Awesome for icons

## Important Notes

- This application was designed to work with MySQL in XAMPP. If you're migrating from another database system, make sure to run the appropriate database setup scripts.
- For optimal performance, ensure that the directory permissions are correctly set.
- The application uses an external API for prayer times as a fallback if the database doesn't have the required data.

## Troubleshooting

If you encounter any issues:

1. **Database connection errors**
   - Verify that your MySQL service is running
   - Check the database credentials in `includes/db-connect.php`
   - Ensure the database and tables have been created properly

2. **Missing prayer times or features**
   - Check if the database setup script ran correctly
   - Look for PHP error logs in XAMPP's logs directory

3. **Browser UI issues**
   - Clear your browser cache and reload
   - Ensure all JavaScript and CSS files are being loaded correctly