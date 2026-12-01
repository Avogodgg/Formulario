<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// 1. Conexión corregida para MAMP en Mac (usuario 'root', contraseña 'root')
$conexion = new mysqli("localhost", "root", "root", "aplicacion");

// Verificar conexión
if ($conexion->connect_error) {
    echo json_encode(["success" => false, "message" => "Error de conexión a la BD: " . $conexion->connect_error]);
    exit;
}

// Recibir datos desde React Native (JSON)
$data = json_decode(file_get_contents("php://input"), true);

$nombre     = $data["nombre"] ?? '';
$apaterno   = $data["apaterno"] ?? '';
$amaterno   = $data["amaterno"] ?? '';
$correo     = $data["correo"] ?? '';
$telefono   = $data["telefono"] ?? '';
$contrasena = $data["contrasena"] ?? '';

// 2. Unimos los apellidos para la única columna "apellidos" que tiene tu base de datos
// (la app Android ya los envía juntos en "apellidos")
$apellidos = trim($data["apellidos"] ?? ($apaterno . " " . $amaterno));

// Validar datos vacíos
if (empty($nombre) || empty($apellidos) || empty($correo) || empty($telefono) || empty($contrasena)) {
    echo json_encode(["success" => false, "message" => "Faltan datos en el formulario"]);
    exit;
}

// 3. Preparamos el SQL con las columnas exactas
$sql = "INSERT INTO usuarios (nombre, apellidos, correo, telefono, contrasena) VALUES (?, ?, ?, ?, ?)";
$stmt = $conexion->prepare($sql);

if ($stmt === false) {
    echo json_encode(["success" => false, "message" => "Error preparando la consulta: " . $conexion->error]);
    exit;
}

// 4. Pasamos las 5 variables (todas como texto 's') y ejecutamos
$stmt->bind_param("sssss", $nombre, $apellidos, $correo, $telefono, $contrasena);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Usuario guardado con éxito"]);
} else {
    echo json_encode(["success" => false, "message" => "Error al ejecutar el guardado: " . $stmt->error]);
}

$stmt->close();
$conexion->close();
?>
