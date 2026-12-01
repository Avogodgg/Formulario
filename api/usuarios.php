<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=utf-8");

try {
    // Conexión a MySQL (contraseña "root" por defecto en MAMP)
    $conexion = new mysqli("localhost", "root", "root", "aplicacion");
    $conexion->set_charset("utf8mb4");

    // Consulta para obtener todos los usuarios (solo los campos necesarios)
    $sql = "SELECT idUsuario, nombre, apellidos, correo, telefono FROM usuarios";
    $result = $conexion->query($sql);

    $usuarios = array();

    if ($result && $result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $usuarios[] = $row;
        }
    }

    // Devolver los datos en formato JSON
    echo json_encode($usuarios);

    $conexion->close();
} catch (Exception $e) {
    // Devuelve un JSON válido vacío si falla la conexión o la consulta
    echo json_encode([]);
}
?>
