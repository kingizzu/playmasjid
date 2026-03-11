-- Create the database (if it doesn't exist)
CREATE DATABASE IF NOT EXISTS e_mmkb DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE e_mmkb;

-- Create prayer_times table
CREATE TABLE IF NOT EXISTS prayer_times (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL,
    fajr TIME NOT NULL,
    sunrise TIME NOT NULL,
    dhuhr TIME NOT NULL,
    asr TIME NOT NULL,
    maghrib TIME NOT NULL,
    isha TIME NOT NULL,
    UNIQUE KEY idx_date (date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create events table
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_event_date (event_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,  -- Store hashed passwords
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    is_admin BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create infaq_categories table
CREATE TABLE IF NOT EXISTS infaq_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create waqf_categories table
CREATE TABLE IF NOT EXISTS waqf_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create kuliah_categories table
CREATE TABLE IF NOT EXISTS kuliah_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create jenazah_services table
CREATE TABLE IF NOT EXISTS jenazah_services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample prayer times for today and the next few days
INSERT INTO prayer_times (date, fajr, sunrise, dhuhr, asr, maghrib, isha)
VALUES 
    (CURDATE(), '05:30:00', '06:45:00', '12:15:00', '15:30:00', '18:45:00', '20:00:00'),
    (DATE_ADD(CURDATE(), INTERVAL 1 DAY), '05:31:00', '06:46:00', '12:15:00', '15:31:00', '18:44:00', '19:59:00'),
    (DATE_ADD(CURDATE(), INTERVAL 2 DAY), '05:32:00', '06:47:00', '12:15:00', '15:32:00', '18:43:00', '19:58:00'),
    (DATE_ADD(CURDATE(), INTERVAL 3 DAY), '05:33:00', '06:48:00', '12:15:00', '15:33:00', '18:42:00', '19:57:00'),
    (DATE_ADD(CURDATE(), INTERVAL 4 DAY), '05:34:00', '06:49:00', '12:15:00', '15:34:00', '18:41:00', '19:56:00'),
    (DATE_ADD(CURDATE(), INTERVAL 5 DAY), '05:35:00', '06:50:00', '12:15:00', '15:35:00', '18:40:00', '19:55:00'),
    (DATE_ADD(CURDATE(), INTERVAL 6 DAY), '05:36:00', '06:51:00', '12:15:00', '15:36:00', '18:39:00', '19:54:00')
ON DUPLICATE KEY UPDATE 
    fajr = VALUES(fajr),
    sunrise = VALUES(sunrise),
    dhuhr = VALUES(dhuhr),
    asr = VALUES(asr),
    maghrib = VALUES(maghrib),
    isha = VALUES(isha);

-- Insert sample events
INSERT INTO events (title, description, event_date, start_time, end_time, location)
VALUES 
    ('Friday Prayer', 'Weekly Friday prayer and sermon', DATE_ADD(CURDATE(), INTERVAL (6 - WEEKDAY(CURDATE())) % 7 DAY), '13:00:00', '14:00:00', 'Main Prayer Hall'),
    ('Quran Study Circle', 'Weekly Quran study and tafsir session', DATE_ADD(CURDATE(), INTERVAL 2 DAY), '19:30:00', '21:00:00', 'Classroom 2'),
    ('Islamic Exhibition', 'Exhibition of Islamic arts and culture', DATE_ADD(CURDATE(), INTERVAL 5 DAY), '10:00:00', '18:00:00', 'Community Hall');

-- Insert sample user (admin)
-- Username: admin, Password: admin123 (this is just a sample - change in production)
INSERT INTO users (username, password, email, full_name, phone, address, is_admin)
VALUES 
    ('admin', '$2y$10$Ymw49qR1jH0Vrl5X.L7KtuitnTXfE9C9s7xA7c8bBj4D1H8LqG2Ke', 'admin@e-mmkb.org', 'Admin User', '0123456789', 'Admin Office, E-MMKB', 1)
ON DUPLICATE KEY UPDATE id = id;

-- Insert sample infaq categories
INSERT INTO infaq_categories (name, description, icon)
VALUES 
    ('Mosque Maintenance', 'Donations for mosque upkeep and repairs', 'fas fa-mosque'),
    ('Orphan Support', 'Help for orphans in our community', 'fas fa-child'),
    ('Community Programs', 'Funding for community outreach and activities', 'fas fa-users'),
    ('Zakat Distribution', 'Support for distributing zakat to eligible recipients', 'fas fa-hand-holding-usd')
ON DUPLICATE KEY UPDATE 
    name = VALUES(name),
    description = VALUES(description),
    icon = VALUES(icon);

-- Insert sample waqf categories
INSERT INTO waqf_categories (name, description, icon)
VALUES 
    ('Mosque Construction', 'Long-term funds for mosque expansion and construction', 'fas fa-mosque'),
    ('Islamic Education', 'Endowment for Islamic educational programs', 'fas fa-book-open'),
    ('Community Services', 'Funding for ongoing community services and facilities', 'fas fa-hands-helping')
ON DUPLICATE KEY UPDATE 
    name = VALUES(name),
    description = VALUES(description),
    icon = VALUES(icon);

-- Insert sample kuliah categories
INSERT INTO kuliah_categories (name, description, icon)
VALUES 
    ('Fiqh', 'Islamic jurisprudence classes', 'fas fa-book-open'),
    ('Aqidah', 'Islamic theology and belief system', 'fas fa-praying-hands'),
    ('Tajwid', 'Quranic recitation rules and practice', 'fas fa-quran')
ON DUPLICATE KEY UPDATE 
    name = VALUES(name),
    description = VALUES(description),
    icon = VALUES(icon);

-- Insert sample jenazah services
INSERT INTO jenazah_services (name, description, icon)
VALUES 
    ('Mandi Jenazah', 'Ritual washing of the deceased', 'fas fa-water'),
    ('Kafan', 'Shrouding the deceased', 'fas fa-tshirt'),
    ('Solat Jenazah', 'Funeral prayer service', 'fas fa-pray'),
    ('Pengkebumian', 'Burial services and arrangements', 'fas fa-monument')
ON DUPLICATE KEY UPDATE 
    name = VALUES(name),
    description = VALUES(description),
    icon = VALUES(icon);