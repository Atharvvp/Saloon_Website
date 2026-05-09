-- ============================================
-- LUXE SALON - Database Schema
-- Compatible with MySQL 5.7+
-- ============================================

CREATE DATABASE IF NOT EXISTS salon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE salon;

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    service VARCHAR(100) NOT NULL,
    slot_id INT,
    slot_time TIME NOT NULL,
    booking_date DATE NOT NULL,
    notes TEXT,
    status ENUM('pending','confirmed','cancelled') DEFAULT 'confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Slots Table
CREATE TABLE IF NOT EXISTS slots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slot_time TIME NOT NULL,
    slot_label VARCHAR(10) NOT NULL,
    is_booked TINYINT(1) DEFAULT 0,
    booking_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Portfolio Table
CREATE TABLE IF NOT EXISTS portfolio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150),
    type ENUM('image','video') NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    thumbnail VARCHAR(255),
    category VARCHAR(50) DEFAULT 'general',
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admin Table
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- SAMPLE DATA
-- ============================================

-- Insert default slots for today and next 7 days
INSERT INTO slots (slot_time, slot_label, is_booked) VALUES
('10:00:00', '10:00 AM', 0),
('10:30:00', '10:30 AM', 0),
('11:00:00', '11:00 AM', 1),
('11:30:00', '11:30 AM', 0),
('12:00:00', '12:00 PM', 0),
('12:30:00', '12:30 PM', 1),
('13:00:00', '1:00 PM', 0),
('13:30:00', '1:30 PM', 0),
('14:00:00', '2:00 PM', 0),
('14:30:00', '2:30 PM', 1),
('15:00:00', '3:00 PM', 0),
('15:30:00', '3:30 PM', 0),
('16:00:00', '4:00 PM', 0),
('16:30:00', '4:30 PM', 0),
('17:00:00', '5:00 PM', 1);

-- Sample bookings
INSERT INTO bookings (name, phone, email, service, slot_time, booking_date) VALUES
('Priya Sharma', '9876543210', 'priya@email.com', 'Luxury Facial', '11:00:00', CURDATE()),
('Ananya Reddy', '8765432109', 'ananya@email.com', 'Hair Styling', '12:30:00', CURDATE()),
('Meera Patel', '7654321098', 'meera@email.com', 'Body Spa', '14:30:00', CURDATE()),
('Kavya Nair', '9988776655', 'kavya@email.com', 'Nail Art', '17:00:00', CURDATE());

-- Portfolio items (demo paths - replace with actual uploads)
INSERT INTO portfolio (title, type, file_path, category, sort_order) VALUES
('Balayage Perfection', 'image', 'uploads/portfolio/hair1.jpg', 'hair', 1),
('Bridal Glow Facial', 'image', 'uploads/portfolio/facial1.jpg', 'facial', 2),
('Luxury Spa Treatment', 'image', 'uploads/portfolio/spa1.jpg', 'spa', 3),
('Color Transformation', 'image', 'uploads/portfolio/hair2.jpg', 'hair', 4),
('Nail Art Design', 'image', 'uploads/portfolio/nails1.jpg', 'nails', 5),
('Bridal Makeup', 'image', 'uploads/portfolio/makeup1.jpg', 'makeup', 6);

-- Admin user (password: admin123)
INSERT INTO admins (username, password) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');
