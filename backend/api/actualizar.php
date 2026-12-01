
<?php

// ACTUALIZAR DATOS DE LA TABLA USUARIOS

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

// Conexión a MySQL
$conexion = new mysqli("localhost", "root", "root", "aplicacion");

// Verificar conexión
if ($conexion->connect_error) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Error de conexión"
    ]);
    exit;
}

$conexion->set_charset("utf8mb4");

// Recibir datos desde Android (JSON)
$data = json_decode(file_get_contents("php://input"), true);

// Obtener los datos
$idUsuario  = (int) ($data["idUsuario"] ?? 0);
$nombre     = trim($data["nombre"] ?? "");
$apellidos  = trim($data["apellidos"] ?? "");
$correo     = trim($data["correo"] ?? "");
$telefono   = trim($data["telefono"] ?? "");
$contrasena = $data["contrasena"] ?? "";

// Validar datos
if (
    $idUsuario <= 0 ||
    $nombre === "" ||
    $apellidos === "" ||
    $correo === "" ||
    $telefono === "" ||
    $contrasena === ""
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Todos los campos son obligatorios"
    ]);
    exit;
}

// Validar correo
if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "El correo no es válido"
    ]);
    exit;
}

// Validar contraseña
if (strlen($contrasena) < 8) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "La contraseña debe tener al menos 8 caracteres"
    ]);
    exit;
}

// Proteger contraseña
$contrasenaHash = password_hash($contrasena, PASSWORD_DEFAULT);

// Consulta para actualizar
$sql = "UPDATE usuarios
        SET nombre = ?,
            apellidos = ?,
            correo = ?,
            telefono = ?,
            contrasena = ?
        WHERE idUsuario = ?";

$stmt = $conexion->prepare($sql);

$stmt->bind_param(
    "sssssi",
    $nombre,
    $apellidos,
    $correo,
    $telefono,
    $contrasenaHash,
    $idUsuario
);

// Ejecutar actualización
if ($stmt->execute()) {

    echo json_encode([
        "success" => true,
        "message" => "Usuario actualizado correctamente"
    ]);

} else {

    if ($stmt->errno == 1062) {
        http_response_code(409);
        $mensaje = "El correo ya está registrado";
    } else {
        http_response_code(500);
        $mensaje = "Error al actualizar usuario";
    }

    echo json_encode([
        "success" => false,
        "message" => $mensaje
    ]);

}

$stmt->close();
$conexion->close();

?>
