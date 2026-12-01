import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";

export default function MenuScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menú de Opciones</Text>

      <TouchableOpacity style={styles.menuButton} onPress={() => router.push("/recetas")}>
        <Image source={require("@/assets/images/receta.png")} style={styles.icon} />
        <Text style={styles.menuText}>Recetas</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuButton} onPress={() => router.push("/medicamentos")}>
        <Image source={require("@/assets/images/pastillas.png")} style={styles.icon} />
        <Text style={styles.menuText}>Medicamentos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuButton} onPress={() => router.push("/categoria")}>
        <Image source={require("@/assets/images/catalogo.png")} style={styles.icon} />
        <Text style={styles.menuText}>Categoria</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuButton} onPress={() => router.push("/usuarios")}>
        <Image source={require("@/assets/images/usuario.png")} style={styles.icon} />
        <Text style={styles.menuText}>Usuarios</Text>
      </TouchableOpacity>

      {/* Botón de cerrar sesión */}
      <TouchableOpacity style={styles.logoutButton} onPress={() => router.push("/login")}>
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#C1E2E9", 
    padding: 20 
  },
  title: { 
    fontSize: 36, 
    fontWeight: "bold", 
    marginBottom: 30, 
    color: "#030E1A" 
  },
  menuButton: { 
    width: "80%", 
    flexDirection: "row", 
    alignItems: "center", 
    padding: 15, 
    backgroundColor: "#012142", 
    borderRadius: 10, 
    marginVertical: 10 
  },
  icon: {
    width: 70,
    height: 70,
    marginRight: 15,
  },
  menuText: { 
    color: "#fff", 
    fontSize: 25
  },
  logoutButton: { 
    width: "80%", 
    padding: 15, 
    backgroundColor: "#74121C", 
    borderRadius: 10, 
    marginTop: 20, 
    alignItems: "center" 
  },
  logoutText: { 
    color: "#fff", 
    fontSize: 18 
  },
});