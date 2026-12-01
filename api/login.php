<?php 
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// 1. Contraseña 'root' para MAMP en Mac
$conexion = new mysqli("localhost", "root", "root", "aplicacion");
if($conexion->connect_error){
    echo json_encode(array("success" => false, "message" => "Error de conexion a la base de datos"));
    exit;
}

$data = json_decode(file_get_contents("php://input"),true);
$correo = $data['correo'] ?? '';
// 2. Estandarizamos el nombre de la variable a $contrasena
$contrasena = $data['contrasena'] ?? '';

// Validamos usando las variables correctas
if(empty($correo) || empty($contrasena)){
    echo json_encode(array("success" => false, "message" => "Los campos no pueden estar vacios"));
    exit;
}

// 3. Cambiamos 'pass' por 'contrasena' en la consulta SQL para coincidir con la base de datos
$sql = "SELECT idUsuario, nombre, apellidos, correo 
        FROM usuarios 
        WHERE correo=? AND contrasena=?";
$stmt = $conexion->prepare($sql);

if ($stmt === false) {
    echo json_encode(["success" => false, "message" => "Error en la consulta: " . $conexion->error]);
    exit;
}

$stmt->bind_param("ss", $correo, $contrasena);
$stmt->execute();
$result = $stmt->get_result();

if ($result && $result->num_rows > 0) {
    $usuario = $result->fetch_assoc();
    echo json_encode([
        "success" => true,
        "message" => "Login correcto",
        "usuario" => $usuario
    ]);
} else {
    echo json_encode(["success" => false, "message" => "Credenciales inválidas"]);
}

$stmt->close();
$conexion->close();
?>
