<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

$host = 'localhost'; $user = 'root'; $pass = ''; $db = 't2b_learning';
$conn = new mysqli($host, $user, $pass, $db);

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        $result = $conn->query("SELECT * FROM messages ORDER BY id DESC");
        $items = [];
        while($row = $result->fetch_assoc()) {
            $row['lu'] = (bool)$row['lu'];
            $items[] = $row;
        }
        echo json_encode($items);
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $conn->prepare("INSERT INTO messages (nom, email, telephone, sujet, message) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("sssss", $data['nom'], $data['email'], $data['telephone'], $data['sujet'], $data['message']);
        $stmt->execute();
        echo json_encode(['success' => true, 'id' => $conn->insert_id]);
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents('php://input'), true);
        $id = $_GET['id'];
        $stmt = $conn->prepare("UPDATE messages SET lu = 1, reponse = ? WHERE id = ?");
        $stmt->bind_param("si", $data['reponse'], $id);
        $stmt->execute();
        echo json_encode(['success' => true]);
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        $conn->query("DELETE FROM messages WHERE id = $id");
        echo json_encode(['success' => true]);
        break;
}

$conn->close();
?>