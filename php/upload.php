<?php
// ============================================
// upload.php - Portfolio Upload Handler
// ============================================
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['admin_logged_in'])) {
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

require_once 'config.php';

$uploadDir = '../uploads/portfolio/';
if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);

$allowedImages = ['jpg','jpeg','png','webp','gif'];
$allowedVideos = ['mp4','mov','webm'];
$maxSize = 50 * 1024 * 1024; // 50MB

if (!isset($_FILES['file'])) {
    echo json_encode(['error' => 'No file uploaded']);
    exit;
}

$file = $_FILES['file'];
$title = trim($_POST['title'] ?? '');
$category = trim($_POST['category'] ?? 'general');

if ($file['error'] !== UPLOAD_ERR_OK) {
    echo json_encode(['error' => 'Upload error code: ' . $file['error']]);
    exit;
}

if ($file['size'] > $maxSize) {
    echo json_encode(['error' => 'File too large (max 50MB)']);
    exit;
}

$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$type = in_array($ext, $allowedImages) ? 'image' : (in_array($ext, $allowedVideos) ? 'video' : null);

if (!$type) {
    echo json_encode(['error' => 'File type not allowed']);
    exit;
}

$filename = uniqid('portfolio_', true) . '.' . $ext;
$destPath = $uploadDir . $filename;
$dbPath = 'uploads/portfolio/' . $filename;

if (!move_uploaded_file($file['tmp_name'], $destPath)) {
    echo json_encode(['error' => 'Failed to save file']);
    exit;
}

try {
    $stmt = $pdo->prepare("INSERT INTO portfolio (title, type, file_path, category) VALUES (:title, :type, :path, :cat)");
    $stmt->execute([':title' => $title, ':type' => $type, ':path' => $dbPath, ':cat' => $category]);
    
    echo json_encode(['success' => true, 'message' => 'Portfolio item uploaded', 'id' => $pdo->lastInsertId()]);
} catch (PDOException $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>
