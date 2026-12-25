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
        $result = $conn->query("SELECT * FROM actualites ORDER BY date DESC");
        $items = [];
        while($row = $result->fetch_assoc()) {
            $row['featured'] = (bool)$row['featured'];
            $items[] = $row;
        }
        echo json_encode($items);
        break;
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $conn->prepare("INSERT INTO actualites (titre, description, date, tag, featured) VALUES (?, ?, ?, ?, ?)");
        $feat = $data['featured'] ? 1 : 0;
        $stmt->bind_param("ssssi", $data['titre'], $data['description'], $data['date'], $data['tag'], $feat);
        $stmt->execute();
        echo json_encode(['id' => $conn->insert_id]);
        break;
    case 'PUT':
        $data = json_decode(file_get_contents('php://input'), true);
        $id = $_GET['id'];
        $stmt = $conn->prepare("UPDATE actualites SET titre=?, description=?, date=?, tag=?, featured=? WHERE id=?");
        $feat = $data['featured'] ? 1 : 0;
        $stmt->bind_param("ssssii", $data['titre'], $data['description'], $data['date'], $data['tag'], $feat, $id);
        $stmt->execute();
        echo json_encode(['success' => true]);
        break;
    case 'DELETE':
        $id = $_GET['id'];
        $conn->query("DELETE FROM actualites WHERE id=$id");
        echo json_encode(['success' => true]);
        break;
}
$conn->close();
?>