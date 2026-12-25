<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, X-API-Key');

$host = 'localhost'; $user = 'root'; $pass = ''; $db = 't2b_learning';
$conn = new mysqli($host, $user, $pass, $db);

$data = json_decode(file_get_contents('php://input'), true);
$action = $data['action'] ?? '';

$apiKey = 'T2B_LEARNING_2026_Secret_Key_AFSE';
$clientKey = $_SERVER['HTTP_X_API_KEY'] ?? '';

if ($action === 'login') {
    $stmt = $conn->prepare("SELECT * FROM admins WHERE username = ?");
    $stmt->bind_param("s", $data['username']);
    $stmt->execute();
    $result = $stmt->get_result()->fetch_assoc();
    
    if ($result && password_verify($data['password'], $result['password'])) {
        echo json_encode(['success' => true, 'message' => 'Connecté', 'username' => $result['username']]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Identifiants incorrects']);
    }
}
elseif ($action === 'changeUsername' || $action === 'changePassword') {
    if ($clientKey !== $apiKey) {
        echo json_encode(['success' => false, 'message' => 'Accès non autorisé']);
        exit;
    }
    
    $stmt = $conn->prepare("SELECT * FROM admins WHERE id = 1");
    $stmt->execute();
    $admin = $stmt->get_result()->fetch_assoc();
    
    if ($action === 'changeUsername') {
        if (!$admin || !password_verify($data['password'], $admin['password'])) {
            echo json_encode(['success' => false, 'message' => 'Mot de passe incorrect']);
            exit;
        }
        
        $stmt2 = $conn->prepare("SELECT id FROM admins WHERE username = ?");
        $stmt2->bind_param("s", $data['newUsername']);
        $stmt2->execute();
        if ($stmt2->get_result()->fetch_assoc()) {
            echo json_encode(['success' => false, 'message' => 'Cet identifiant existe déjà']);
            exit;
        }
        
        $stmt3 = $conn->prepare("UPDATE admins SET username = ? WHERE id = 1");
        $stmt3->bind_param("s", $data['newUsername']);
        $stmt3->execute();
        echo json_encode(['success' => true, 'message' => 'Identifiant modifié', 'newUsername' => $data['newUsername']]);
    }
    else {
        if (!$admin || !password_verify($data['oldPassword'], $admin['password'])) {
            echo json_encode(['success' => false, 'message' => 'Ancien mot de passe incorrect']);
            exit;
        }
        
        $hash = password_hash($data['newPassword'], PASSWORD_DEFAULT);
        $stmt2 = $conn->prepare("UPDATE admins SET password = ? WHERE id = 1");
        $stmt2->bind_param("s", $hash);
        $stmt2->execute();
        echo json_encode(['success' => true, 'message' => 'Mot de passe changé']);
    }
}
else {
    echo json_encode(['success' => false, 'message' => 'Action inconnue']);
}

$conn->close();
?>