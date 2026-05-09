<?php
// ============================================
// fetch_slots.php - Return available slots as JSON
// ============================================
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once 'config.php';

$date = isset($_GET['date']) ? $_GET['date'] : date('Y-m-d');

// Validate date
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
    echo json_encode(['error' => 'Invalid date format']);
    exit;
}

try {
    // Get all base slots
    $stmt = $pdo->prepare("
        SELECT s.id, s.slot_time, s.slot_label,
               CASE WHEN b.id IS NOT NULL THEN 1 ELSE 0 END as is_booked
        FROM slots s
        LEFT JOIN bookings b ON TIME(b.slot_time) = s.slot_time 
             AND b.booking_date = :date 
             AND b.status != 'cancelled'
        WHERE s.booking_date IS NULL OR s.booking_date = :date2
        GROUP BY s.id
        ORDER BY s.slot_time
    ");
    $stmt->execute([':date' => $date, ':date2' => $date]);
    $slots = $stmt->fetchAll();

    // Also check for globally booked slots
    $stmtGlobal = $pdo->prepare("SELECT slot_time FROM slots WHERE is_booked = 1");
    $stmtGlobal->execute();
    $globalBooked = array_column($stmtGlobal->fetchAll(), 'slot_time');

    foreach ($slots as &$slot) {
        if (in_array($slot['slot_time'], $globalBooked)) {
            $slot['is_booked'] = 1;
        }
    }

    echo json_encode(['success' => true, 'slots' => $slots, 'date' => $date]);
} catch (PDOException $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>
