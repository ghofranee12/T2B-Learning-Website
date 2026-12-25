<?php
$host = 'localhost'; $user = 'root'; $pass = ''; $db = 't2b_learning';
$conn = new mysqli($host, $user, $pass, $db);

$result = $conn->query("SELECT * FROM admins WHERE id = 1");
$admin = $result->fetch_assoc();

$hash = password_hash($admin['password'], PASSWORD_DEFAULT);

$stmt = $conn->prepare("UPDATE admins SET password = ? WHERE id = 1");
$stmt->bind_param("s", $hash);
$stmt->execute();

echo "SUCCÈS ! Mot de passe hashé.<br>";
echo "Nouveau hash : " . $hash;

$conn->close();
?>