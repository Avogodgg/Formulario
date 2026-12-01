import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";

export default function MedicamentoForm() {
  const router = useRouter();

  const [nombreComercial, setNombreComercial] = useState("");
  const [nombreQuimico, setNombreQuimico] = useState("");
  const [categoria, setCategoria] = useState("");
  const [presentacion, setPresentacion] = useState("");
  const [fCaducidad, setFCaducidad] = useState("");
  const [fRegistro, setFRegistro] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [laboratorios, setLaboratorios] = useState("");
  const [precio, setPrecio] = useState("");
  const [concentracion, setConcentracion] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const handleGuardar = () => {
    console.log({
      nombreComercial,
      nombreQuimico,
      categoria,
      presentacion,
      fCaducidad,
      fRegistro,
      cantidad,
      laboratorios,
      precio,
      concentracion,
      descripcion,
    });
    alert("Medicamento guardado!");
  };

  const handleCancelar = () => {
    router.push("/(tabs)/menu");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require("@/assets/images/pastillas.png")} style={styles.imagen} /> {/* NUEVO */}

      <Text style={styles.title}>MEDICAMENTOS</Text>

      <View style={styles.fila}>
        <Text style={styles.label}>Nombre comercial:</Text>
        <TextInput style={styles.input} value={nombreComercial} onChangeText={setNombreComercial} />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Nombre químico:</Text>
        <TextInput style={styles.input} value={nombreQuimico} onChangeText={setNombreQuimico} />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Categoría:</Text>
        <TextInput style={styles.input} value={categoria} onChangeText={setCategoria} />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Presentación (tabletas/jarabe/cápsulas):</Text>
        <TextInput style={styles.input} value={presentacion} onChangeText={setPresentacion} />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>F. caducidad:</Text>
        <TextInput
          style={styles.input}
          placeholder="DD/MM/AAAA"
          value={fCaducidad}
          onChangeText={setFCaducidad}
        />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>F. registro:</Text>
        <TextInput
          style={styles.input}
          placeholder="DD/MM/AAAA"
          value={fRegistro}
          onChangeText={setFRegistro}
        />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Unidad/cantidad disponible:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={cantidad}
          onChangeText={setCantidad}
        />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Laboratorios:</Text>
        <TextInput style={styles.input} value={laboratorios} onChangeText={setLaboratorios} />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Precio:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={precio}
          onChangeText={setPrecio}
        />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Concentración:</Text>
        <TextInput style={styles.input} value={concentracion} onChangeText={setConcentracion} />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Descripción:</Text>
        <TextInput
          style={[styles.input, styles.inputMultilinea]}
          multiline
          value={descripcion}
          onChangeText={setDescripcion}
        />
      </View>

      <View style={styles.botonesFila}>
        <TouchableOpacity style={[styles.boton, styles.botonCancelar]} onPress={handleCancelar}>
          <Text style={styles.buttonText}>Cancelar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.boton, styles.botonGuardar]} onPress={handleGuardar}>
          <Text style={styles.buttonText}>Guardar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#eef3f6",
  },
  imagen: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 60,
    height: 60,
    resizeMode: "contain",
  },
  title: {
    fontSize: 28    ,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#000",
  },
  fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
    width: "45%",
  },
  input: {
    width: "53%",
    minHeight: 45,
    backgroundColor: "#C8C8D2",
    paddingHorizontal: 10,
    color: "#000",
  },
  inputMultilinea: {
    minHeight: 80,
    textAlignVertical: "top",
    paddingTop: 10,
  },
  botonesFila: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    marginBottom: 20,
  },
  boton: {
    width: "40%",
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  botonCancelar: {
    backgroundColor: "#D32F2F",
  },
  botonGuardar: {
    backgroundColor: "#388E3C",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});