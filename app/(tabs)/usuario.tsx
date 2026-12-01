import { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, View, Alert } from "react-native";
import { useRouter } from "expo-router";

// Define el tipo de usuario para TypeScript
interface Usuario {
  idUsuario: number;
  nombre: string;
  apellidos: string;
  correo: string;
  telefono: string;
}

export default function UsuarioForm() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  const handleGuardar = async () => {
    // Dividimos el campo único de apellidos para cumplir con la validación de registro.php
    const partesApellidos = apellidos.trim().split(" ");
    const apaterno = partesApellidos[0] || "";
    // Si solo tiene un apellido, mandamos un espacio para que PHP no lo detecte como vacío
    const amaterno = partesApellidos.length > 1 ? partesApellidos.slice(1).join(" ") : " ";

    try {
      const response = await fetch("http://192.168.137.247:8888/AppBackend/api/registro.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          apaterno, 
          amaterno, 
          correo,
          telefono,
          contrasena,
        }),
      });

      const data = await response.json();
      console.log(data);

      if (data.success) {
        // Navega automáticamente al menú después de guardar
        Alert.alert("Usuario guardado!");
        setNombre("");
        setApellidos("");
        setCorreo("");
        setTelefono("");
        setContrasena("");
        fetchUsuarios();
        router.push("/(tabs)/menu");
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo conectar con el servidor");
      console.error(error);
    }
  };

  const fetchUsuarios = async () => {
    try {
      const response = await fetch("http://192.168.137.247:8888/AppBackend/api/usuarios.php");
      const data: Usuario[] = await response.json();
      setUsuarios(data);
    } catch (error) {
      console.error("Error fetching usuarios:", error);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const handleEliminar = async (idUsuario: number) => {
    try {
      const response = await fetch("http://192.168.137.247:8888/AppBackend/api/eliminar.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idUsuario }),
      });
      const data = await response.json();
      if (data.success) {
        Alert.alert("Usuario eliminado");
        fetchUsuarios();
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo conectar con el servidor");
      console.error(error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registro de Usuarios</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Apellidos"
        value={apellidos}
        onChangeText={setApellidos}
      />

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        keyboardType="email-address"
        value={correo}
        onChangeText={setCorreo}
      />

      <TextInput
        style={styles.input}
        placeholder="Teléfono"
        keyboardType="phone-pad"
        value={telefono}
        onChangeText={setTelefono}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={contrasena}
        onChangeText={setContrasena}
      />

      <TouchableOpacity style={styles.button} onPress={handleGuardar}>
        <Text style={styles.buttonText}>Guardar Usuario</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={() => router.push("/(tabs)/menu")}>
        <Text style={styles.buttonText}>Cancelar</Text>
      </TouchableOpacity>

      <Text style={[styles.title, { fontSize: 22, marginTop: 30 }]}>Usuarios Registrados</Text>
      {usuarios.map((usuario) => (
        <View
          key={usuario.idUsuario}
          style={{
            marginBottom: 10,
            backgroundColor: "#fff",
            padding: 10,
            borderRadius: 8,
            width: "100%",
          }}
        >
          <Text>Nombre Completo: {usuario.nombre} {usuario.apellidos} </Text>
          <Text>Correo: {usuario.correo}</Text>
          <Text>Teléfono: {usuario.telefono}</Text>
          <TouchableOpacity
            style={{
              backgroundColor: "#E53935",
              padding: 8,
              borderRadius: 6,
              marginTop: 8,
              alignSelf: "flex-end",
            }}
            onPress={() => handleEliminar(usuario.idUsuario)}
          >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#E8EBF8FF",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#020F15FF",
  },
  input: {
    width: "100%",
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#033265FF",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
