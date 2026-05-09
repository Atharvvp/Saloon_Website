<?php
// ============================================
// book.php - Handle Booking Submission
// ============================================
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get and sanitize input
$data = json_decode(file_get_contents('php://input'), true);
if (!$data) {
    $data = $_POST;
}

$name    = trim($data['name'] ?? '');
$phone   = trim($data['phone'] ?? '');
$email   = trim($data['email'] ?? '');
$service = trim($data['service'] ?? '');
$slot_id = intval($data['slot_id'] ?? 0);
$date    = trim($data['date'] ?? date('Y-m-d'));
$notes   = trim($data['notes'] ?? '');

// Validation
if (empty($name) || empty($phone) || empty($service) || empty($slot_id)) {
    echo json_encode(['error' => 'All required fields must be filled']);
    exit;
}

if (!preg_match('/^[0-9+\-\s]{7,15}$/', $phone)) {
    echo json_encode(['error' => 'Invalid phone number']);
    exit;
}

try {
    // Get slot time
    $stmtSlot = $pdo->prepare("SELECT slot_time, slot_label FROM slots WHERE id = :id LIMIT 1");
    $stmtSlot->execute([':id' => $slot_id]);
    $slot = $stmtSlot->fetch();

    if (!$slot) {
        echo json_encode(['error' => 'Invalid slot selected']);
        exit;
    }

    // Check if slot is already booked for that date
    $stmtCheck = $pdo->prepare("
        SELECT COUNT(*) FROM bookings 
        WHERE slot_time = :slot_time 
        AND booking_date = :date 
        AND status != 'cancelled'
    ");
    $stmtCheck->execute([':slot_time' => $slot['slot_time'], ':date' => $date]);
    
    if ($stmtCheck->fetchColumn() > 0) {
        echo json_encode(['error' => 'This slot has already been booked. Please choose another.']);
        exit;
    }

    // Insert booking
    $stmtInsert = $pdo->prepare("
        INSERT INTO bookings (name, phone, email, service, slot_id, slot_time, booking_date, notes)
        VALUES (:name, :phone, :email, :service, :slot_id, :slot_time, :date, :notes)
    ");
    $stmtInsert->execute([
        ':name'      => $name,
        ':phone'     => $phone,
        ':email'     => $email,
        ':service'   => $service,
        ':slot_id'   => $slot_id,
        ':slot_time' => $slot['slot_time'],
        ':date'      => $date,
        ':notes'     => $notes
    ]);

    $bookingId = $pdo->lastInsertId();

    echo json_encode([
        'success'    => true,
        'message'    => 'Booking confirmed!',
        'booking_id' => $bookingId,
        'slot_label' => $slot['slot_label'],
        'date'       => $date,
        'name'       => $name,
        'service'    => $service
    ]);

} catch (PDOException $e) {
    echo json_encode(['error' => 'Booking failed: ' . $e->getMessage()]);
}
?>
