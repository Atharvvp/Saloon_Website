<?php
// ============================================
// LUXE SALON - Admin Panel
// ============================================
session_start();

// Simple auth
$ADMIN_USER = 'admin';
$ADMIN_PASS = 'admin123'; // Change this!

if (isset($_POST['login'])) {
    if ($_POST['username'] === $ADMIN_USER && $_POST['password'] === $ADMIN_PASS) {
        $_SESSION['admin_logged_in'] = true;
        header('Location: index.php');
        exit;
    } else {
        $loginError = 'Invalid credentials';
    }
}

if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: index.php');
    exit;
}

if (!isset($_SESSION['admin_logged_in'])) {
    // Show login form
    ?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Luxe Admin — Login</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="admin.css">
  <style>
    body { display:flex; align-items:center; justify-content:center; min-height:100vh; }
    .login-box {
      background:var(--admin-card); border:1px solid var(--admin-border);
      border-radius:24px; padding:3rem; width:100%; max-width:400px;
    }
    .login-logo { font-family:'Cormorant Garamond',serif; font-size:2rem; color:var(--accent); margin-bottom:.3rem; }
    .login-sub { color:var(--admin-text2); font-size:.82rem; letter-spacing:.15em; text-transform:uppercase; margin-bottom:2rem; }
    .error-msg { background:rgba(229,57,53,.1); border:1px solid rgba(229,57,53,.3); color:#e53935; padding:.7rem 1rem; border-radius:8px; font-size:.85rem; margin-bottom:1rem; }
  </style>
</head>
<body>
  <div class="login-box">
    <div class="login-logo">LUXE.</div>
    <div class="login-sub">Admin Panel</div>
    <?php if (isset($loginError)): ?>
      <div class="error-msg"><?= htmlspecialchars($loginError) ?></div>
    <?php endif; ?>
    <form method="POST">
      <div class="form-group">
        <label>Username</label>
        <input type="text" name="username" placeholder="admin" required autofocus>
      </div>
      <div class="form-group">
        <label>Password</label>
        <input type="password" name="password" placeholder="••••••••" required>
      </div>
      <button type="submit" name="login" class="btn-admin btn-admin-accent" style="width:100%;justify-content:center;padding:.9rem;">
        Sign In
      </button>
    </form>
    <p style="margin-top:1rem;text-align:center;font-size:.78rem;color:var(--admin-text2);">
      Default: admin / admin123
    </p>
  </div>
</body>
</html>
    <?php
    exit;
}

// ── DB ──
require_once '../php/config.php';

// Handle actions
$message = '';

// Delete booking
if (isset($_GET['delete_booking'])) {
    $id = intval($_GET['delete_booking']);
    $pdo->prepare("UPDATE bookings SET status='cancelled' WHERE id=?")->execute([$id]);
    $message = 'Booking cancelled.';
}

// Add slot
if (isset($_POST['add_slot'])) {
    $time  = $_POST['slot_time'];
    $label = date('g:i A', strtotime($time));
    $pdo->prepare("INSERT INTO slots (slot_time, slot_label) VALUES (?,?)")->execute([$time.':00', $label]);
    $message = 'Slot added: ' . $label;
}

// Delete slot
if (isset($_GET['delete_slot'])) {
    $id = intval($_GET['delete_slot']);
    $pdo->prepare("DELETE FROM slots WHERE id=?")->execute([$id]);
    $message = 'Slot deleted.';
}

// Toggle slot availability
if (isset($_GET['toggle_slot'])) {
    $id = intval($_GET['toggle_slot']);
    $pdo->prepare("UPDATE slots SET is_booked = 1 - is_booked WHERE id=?")->execute([$id]);
    $message = 'Slot status updated.';
}

// Delete portfolio item
if (isset($_GET['delete_portfolio'])) {
    $id = intval($_GET['delete_portfolio']);
    $stmt = $pdo->prepare("SELECT file_path FROM portfolio WHERE id=?");
    $stmt->execute([$id]);
    $item = $stmt->fetch();
    if ($item && file_exists('../' . $item['file_path'])) {
        unlink('../' . $item['file_path']);
    }
    $pdo->prepare("DELETE FROM portfolio WHERE id=?")->execute([$id]);
    $message = 'Portfolio item deleted.';
}

// Fetch data
$bookings  = $pdo->query("SELECT * FROM bookings ORDER BY booking_date DESC, slot_time DESC LIMIT 50")->fetchAll();
// FIXED: Added alias 's' to slots table
$slots     = $pdo->query("
    SELECT s.*, (
        SELECT COUNT(*)
        FROM bookings b
        WHERE TIME(b.slot_time) = s.slot_time
        AND b.status != 'cancelled'
        AND b.booking_date = CURDATE()
    ) as today_booked
    FROM slots s
    ORDER BY s.slot_time
")->fetchAll();
$portfolio = $pdo->query("SELECT * FROM portfolio ORDER BY created_at DESC")->fetchAll();

$totalBookings  = $pdo->query("SELECT COUNT(*) FROM bookings WHERE status!='cancelled'")->fetchColumn();
$todayBookings  = $pdo->query("SELECT COUNT(*) FROM bookings WHERE booking_date=CURDATE() AND status!='cancelled'")->fetchColumn();
$availableSlots = $pdo->query("SELECT COUNT(*) FROM slots WHERE is_booked=0")->fetchColumn();
$portfolioCount = $pdo->query("SELECT COUNT(*) FROM portfolio")->fetchColumn();

$tab = $_GET['tab'] ?? 'dashboard';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Luxe Admin — Dashboard</title>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="admin.css">
</head>
<body>

<!-- ── SIDEBAR ── -->
<aside class="sidebar" id="sidebar">
  <div class="sidebar-logo">LUXE.</div>
  <nav class="sidebar-nav">
    <a href="?tab=dashboard" class="<?= $tab==='dashboard'?'active':'' ?>">
      <span class="nav-icon">◈</span> Dashboard
    </a>
    <a href="?tab=bookings" class="<?= $tab==='bookings'?'active':'' ?>">
      <span class="nav-icon">📅</span> Bookings
      <?php if ($todayBookings > 0): ?>
        <span class="topbar-badge" style="margin-left:auto;"><?= $todayBookings ?></span>
      <?php endif; ?>
    </a>
    <a href="?tab=slots" class="<?= $tab==='slots'?'active':'' ?>">
      <span class="nav-icon">🕐</span> Manage Slots
    </a>
    <a href="?tab=portfolio" class="<?= $tab==='portfolio'?'active':'' ?>">
      <span class="nav-icon">🖼</span> Portfolio
    </a>
    <a href="../index.html" style="margin-top:auto;">
      <span class="nav-icon">↗</span> View Website
    </a>
  </nav>
  <div class="sidebar-footer">
    <a href="?logout=1">⏻ Logout</a>
  </div>
</aside>

<!-- ── MAIN ── -->
<main class="admin-main">
  <div class="admin-topbar">
    <h2>
      <?php
        $titles = ['dashboard'=>'Dashboard','bookings'=>'Bookings','slots'=>'Slot Management','portfolio'=>'Portfolio'];
        echo $titles[$tab] ?? 'Dashboard';
      ?>
    </h2>
    <div class="admin-topbar-right">
      <span style="font-size:.82rem;color:var(--admin-text2);">Welcome, Admin</span>
      <span class="topbar-badge">Live</span>
    </div>
  </div>

  <div class="admin-body">
    <?php if ($message): ?>
      <div style="background:rgba(212,163,115,.15);border:1px solid rgba(212,163,115,.4);color:var(--accent);padding:.8rem 1.2rem;border-radius:10px;margin-bottom:1.5rem;font-size:.88rem;">
        ✓ <?= htmlspecialchars($message) ?>
      </div>
    <?php endif; ?>

    <!-- ── DASHBOARD ── -->
    <?php if ($tab === 'dashboard'): ?>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-card-icon">📅</div>
        <div class="stat-card-num"><?= $totalBookings ?></div>
        <div class="stat-card-label">Total Bookings</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon">✨</div>
        <div class="stat-card-num"><?= $todayBookings ?></div>
        <div class="stat-card-label">Today's Bookings</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon">🕐</div>
        <div class="stat-card-num"><?= $availableSlots ?></div>
        <div class="stat-card-label">Available Slots</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon">🖼</div>
        <div class="stat-card-num"><?= $portfolioCount ?></div>
        <div class="stat-card-label">Portfolio Items</div>
      </div>
    </div>

    <!-- Recent Bookings -->
    <div class="panel">
      <div class="panel-header">
        <h3>Recent Bookings</h3>
        <a href="?tab=bookings" class="btn-admin btn-admin-ghost" style="font-size:.75rem;padding:.4rem .9rem;">View All</a>
      </div>
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead><tr><th>Client</th><th>Service</th><th>Date</th><th>Time</th><th>Status</th></tr></thead>
          <tbody>
            <?php foreach(array_slice($bookings,0,8) as $b): ?>
            <tr>
              <td>
                <div style="font-weight:500;"><?= htmlspecialchars($b['name']) ?></div>
                <div style="font-size:.78rem;color:var(--admin-text2);"><?= htmlspecialchars($b['phone']) ?></div>
              </td>
              <td><?= htmlspecialchars($b['service']) ?></td>
              <td><?= date('d M Y', strtotime($b['booking_date'])) ?></td>
              <td><?= date('g:i A', strtotime($b['slot_time'])) ?></td>
              <td><span class="badge badge-<?= $b['status']==='confirmed'?'success':($b['status']==='pending'?'warning':'danger') ?>"><?= $b['status'] ?></span></td>
            </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ── BOOKINGS TAB ── -->
    <?php elseif ($tab === 'bookings'): ?>
    <div class="panel">
      <div class="panel-header">
        <h3>All Bookings (<?= count($bookings) ?>)</h3>
      </div>
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead><tr><th>#</th><th>Client</th><th>Phone</th><th>Service</th><th>Date</th><th>Time</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            <?php foreach($bookings as $b): ?>
            <tr>
              <td style="color:var(--admin-text2);"><?= $b['id'] ?></td>
              <td>
                <div style="font-weight:500;"><?= htmlspecialchars($b['name']) ?></div>
                <?php if ($b['email']): ?><div style="font-size:.75rem;color:var(--admin-text2);"><?= htmlspecialchars($b['email']) ?></div><?php endif; ?>
              </td>
              <td><?= htmlspecialchars($b['phone']) ?></td>
              <td><?= htmlspecialchars($b['service']) ?></td>
              <td><?= date('d M Y', strtotime($b['booking_date'])) ?></td>
              <td><?= date('g:i A', strtotime($b['slot_time'])) ?></td>
              <td><span class="badge badge-<?= $b['status']==='confirmed'?'success':($b['status']==='pending'?'warning':'danger') ?>"><?= $b['status'] ?></span></td>
              <td>
                <?php if ($b['status'] !== 'cancelled'): ?>
                  <a href="?tab=bookings&delete_booking=<?= $b['id'] ?>" class="btn-admin btn-admin-danger" style="padding:.3rem .7rem;font-size:.72rem;" onclick="return confirm('Cancel this booking?')">Cancel</a>
                <?php endif; ?>
              </td>
            </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ── SLOTS TAB ── -->
    <?php elseif ($tab === 'slots'): ?>
    <div style="display:grid;grid-template-columns:1fr 1.5fr;gap:2rem;align-items:start;">
      <!-- Add Slot Form -->
      <div class="panel">
        <div class="panel-header"><h3>Add New Slot</h3></div>
        <div class="panel-body">
          <form method="POST">
            <div class="form-group">
              <label>Time</label>
              <input type="time" name="slot_time" required>
            </div>
            <button type="submit" name="add_slot" class="btn-admin btn-admin-accent">+ Add Slot</button>
          </form>
        </div>
      </div>
      <!-- Slots List -->
      <div class="panel">
        <div class="panel-header"><h3>All Slots (<?= count($slots) ?>)</h3></div>
        <div class="panel-body">
          <div class="admin-slots-grid">
            <?php foreach($slots as $s): ?>
            <div class="admin-slot <?= $s['is_booked']?'is-booked':'' ?>">
              <span class="slot-time-label"><?= htmlspecialchars($s['slot_label']) ?></span>
              <div style="display:flex;gap:.3rem;">
                <a href="?tab=slots&toggle_slot=<?= $s['id'] ?>" class="btn-admin btn-admin-ghost" style="padding:.2rem .5rem;font-size:.68rem;" title="Toggle">
                  <?= $s['is_booked'] ? '🔓' : '🔒' ?>
                </a>
                <a href="?tab=slots&delete_slot=<?= $s['id'] ?>" class="btn-admin btn-admin-danger" style="padding:.2rem .5rem;font-size:.68rem;" onclick="return confirm('Delete slot?')">✕</a>
              </div>
            </div>
            <?php endforeach; ?>
          </div>
        </div>
      </div>
    </div>

    <!-- ── PORTFOLIO TAB ── -->
    <?php elseif ($tab === 'portfolio'): ?>
    <div style="display:grid;grid-template-columns:1fr 1.6fr;gap:2rem;align-items:start;">
      <!-- Upload Form -->
      <div class="panel">
        <div class="panel-header"><h3>Upload Portfolio</h3></div>
        <div class="panel-body">
          <form method="POST" action="../php/upload.php" enctype="multipart/form-data" id="uploadForm">
            <div class="upload-zone" id="uploadZone" onclick="document.getElementById('fileInput').click()">
              <div class="upload-zone-icon">📁</div>
              <p>Drag & drop or <span>browse files</span></p>
              <p style="font-size:.75rem;margin-top:.4rem;">JPG, PNG, WebP, MP4, MOV — Max 50MB</p>
            </div>
            <input type="file" id="fileInput" name="file" style="display:none" accept="image/*,video/*">
            <div style="margin-top:1rem;">
              <div class="form-group">
                <label>Title</label>
                <input type="text" name="title" placeholder="e.g. Bridal Transformation">
              </div>
              <div class="form-group">
                <label>Category</label>
                <select name="category">
                  <option value="hair">Hair</option>
                  <option value="facial">Facial</option>
                  <option value="spa">Spa</option>
                  <option value="nails">Nails</option>
                  <option value="makeup">Makeup</option>
                  <option value="general">General</option>
                </select>
              </div>
              <button type="submit" class="btn-admin btn-admin-accent" id="uploadBtn">Upload</button>
            </div>
          </form>
        </div>
      </div>
      <!-- Portfolio Grid -->
      <div class="panel">
        <div class="panel-header"><h3>Portfolio Items (<?= count($portfolio) ?>)</h3></div>
        <div class="panel-body">
          <?php if (empty($portfolio)): ?>
            <p style="color:var(--admin-text2);text-align:center;padding:2rem;">No items yet. Upload your first portfolio piece!</p>
          <?php else: ?>
          <div class="admin-portfolio-grid">
            <?php foreach($portfolio as $p): ?>
            <div class="admin-portfolio-thumb">
              <?php if ($p['type'] === 'image'): ?>
                <img src="../<?= htmlspecialchars($p['file_path']) ?>" alt="<?= htmlspecialchars($p['title']) ?>">
              <?php else: ?>
                <video src="../<?= htmlspecialchars($p['file_path']) ?>" muted></video>
              <?php endif; ?>
              <div class="admin-portfolio-actions">
                <a href="?tab=portfolio&delete_portfolio=<?= $p['id'] ?>" class="btn-admin btn-admin-danger" style="padding:.3rem .6rem;font-size:.72rem;" onclick="return confirm('Delete this item?')">✕ Delete</a>
              </div>
              <?php if ($p['title']): ?>
                <div style="padding:.4rem .6rem;font-size:.72rem;color:var(--admin-text2);"><?= htmlspecialchars($p['title']) ?></div>
              <?php endif; ?>
            </div>
            <?php endforeach; ?>
          </div>
          <?php endif; ?>
        </div>
      </div>
    </div>
    <?php endif; ?>

  </div>
</main>

<div class="admin-toast" id="adminToast"></div>

<script>
// Upload form feedback
const uploadForm = document.getElementById('uploadForm');
const fileInput  = document.getElementById('fileInput');
const uploadZone = document.getElementById('uploadZone');
const uploadBtn  = document.getElementById('uploadBtn');

if (fileInput) {
  fileInput.addEventListener('change', () => {
    const f = fileInput.files[0];
    if (f) uploadZone.querySelector('p').textContent = '✓ ' + f.name;
  });
}

['dragover','dragleave','drop'].forEach(ev => {
  uploadZone?.addEventListener(ev, e => {
    e.preventDefault();
    if (ev === 'dragover') uploadZone.classList.add('dragover');
    else uploadZone.classList.remove('dragover');
    if (ev === 'drop') {
      fileInput.files = e.dataTransfer.files;
      uploadZone.querySelector('p').textContent = '✓ ' + e.dataTransfer.files[0]?.name;
    }
  });
});

if (uploadForm) {
  uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    uploadBtn.textContent = 'Uploading...';
    uploadBtn.disabled = true;
    try {
      const fd  = new FormData(uploadForm);
      const res = await fetch('../php/upload.php', { method:'POST', body: fd });
      const data= await res.json();
      showAdminToast(data.success ? '✓ Uploaded!' : '✗ ' + data.error);
      if (data.success) setTimeout(() => location.reload(), 1200);
    } catch {
      showAdminToast('Upload failed.');
    }
    uploadBtn.textContent = 'Upload';
    uploadBtn.disabled = false;
  });
}

function showAdminToast(msg) {
  const t = document.getElementById('adminToast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
</script>
</body>
</html>