<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

$host = 'localhost';
$user = 'root';
$pass = '';
$db = 't2b_learning';

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die(json_encode(['error' => 'Connection failed']));
}

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        $result = $conn->query("SELECT * FROM formations ORDER BY id DESC");
        $items = [];
        while($row = $result->fetch_assoc()) {
            $row['populaire'] = (bool)$row['populaire'];
            $items[] = $row;
        }
        echo json_encode($items);
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $conn->prepare("INSERT INTO formations (titre, categorie, description, niveau, duree, populaire, image) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $pop = isset($data['populaire']) && $data['populaire'] ? 1 : 0;
        $stmt->bind_param("sssssis", $data['titre'], $data['categorie'], $data['description'], $data['niveau'], $data['duree'], $pop, $data['image']);
        $stmt->execute();
        echo json_encode(['id' => $conn->insert_id]);
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents('php://input'), true);
        $id = $_GET['id'];
        $stmt = $conn->prepare("UPDATE formations SET titre=?, categorie=?, description=?, niveau=?, duree=?, populaire=?, image=? WHERE id=?");
        $pop = isset($data['populaire']) && $data['populaire'] ? 1 : 0;
        $stmt->bind_param("sssssisi", $data['titre'], $data['categorie'], $data['description'], $data['niveau'], $data['duree'], $pop, $data['image'], $id);
        $stmt->execute();
        echo json_encode(['success' => true]);
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        $conn->query("DELETE FROM formations WHERE id=$id");
        echo json_encode(['success' => true]);
        break;
}

$conn->close();
?>