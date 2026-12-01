<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conexion = new mysqli("localhost", "root", "root", "aplicacion");
if ($conexion->connect_error) {
    echo json_encode(["success" => false, "message" => "Error de conexión"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$idUsuario = (int) $data["idUsuario"] ?? 0;

if (empty($idUsuario)) {
    echo json_encode(["success" => false, "message" => "Falta idUsuario"]);
    exit;
}

$sql = "DELETE FROM usuarios WHERE idUsuario = ?";
$stmt = $conexion->prepare($sql);
$stmt->bind_param("i", $idUsuario);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Usuario eliminado"]);
} else {
    echo json_encode(["success" => false, "message" => "Error al eliminar"]);
}

$stmt->close();
$conexion->close();
?>