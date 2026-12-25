<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

$host = 'localhost';
$user = 'root';
$pass = '';
$db = 't2b_learning';

$conn = new mysqli($host, $user, $pass, $db, );

if ($conn->connect_error) {
    die(json_encode(['error' => 'Connection failed']));
}

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        $result = $conn->query("SELECT * FROM catalogue ORDER BY id DESC");
        $items = [];
        while($row = $result->fetch_assoc()) {
            $items[] = $row;
        }
        echo json_encode($items);
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $conn->prepare("INSERT INTO catalogue (titre, type, description, duree, niveau, image) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("ssssss", $data['titre'], $data['type'], $data['description'], $data['duree'], $data['niveau'], $data['image']);
        $stmt->execute();
        echo json_encode(['id' => $conn->insert_id]);
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents('php://input'), true);
        $id = $_GET['id'];
        $stmt = $conn->prepare("UPDATE catalogue SET titre=?, type=?, description=?, duree=?, niveau=?, image=? WHERE id=?");
        $stmt->bind_param("ssssssi", $data['titre'], $data['type'], $data['description'], $data['duree'], $data['niveau'], $data['image'], $id);
        $stmt->execute();
        echo json_encode(['success' => true]);
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        $conn->query("DELETE FROM catalogue WHERE id=$id");
        echo json_encode(['success' => true]);
        break;
}

$conn->close();
?>