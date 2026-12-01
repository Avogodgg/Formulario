import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";

type MedicamentoReceta = {
  medicamento: string;
  dosis: string;
  frecuencia: string;
  duracion: string;
  via: string;
};

const medicamentoVacio: MedicamentoReceta = {
  medicamento: "",
  dosis: "",
  frecuencia: "",
  duracion: "",
  via: "",
};

export default function RecetaForm() {
  const router = useRouter();

  const [nombrePaciente, setNombrePaciente] = useState("");
  const [fechaRegistro, setFechaRegistro] = useState("");
  const [diagnostico, setDiagnostico] = useState("");
  const [indicaciones, setIndicaciones] = useState("");
  const [medicamentos, setMedicamentos] = useState<MedicamentoReceta[]>([{ ...medicamentoVacio }]);

  const actualizarMedicamento = (index: number, campo: keyof MedicamentoReceta, valor: string) => {
    const copia = [...medicamentos];
    copia[index] = { ...copia[index], [campo]: valor };
    setMedicamentos(copia);
  };

  const handleGuardar = () => {
    // Aquí podrías guardar los datos en tu base de datos
    console.log({ nombrePaciente, fechaRegistro, diagnostico, indicaciones, medicamentos });
    alert("Receta guardada!");
  };

  const handleCancelar = () => {
    router.push("/(tabs)/menu");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Registro de Recetas</Text>
        <Image source={require("@/assets/images/receta.png")} style={styles.icono} />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Nombre del Paciente:</Text>
        <TextInput
          style={styles.input}
          value={nombrePaciente}
          onChangeText={setNombrePaciente}
        />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Fecha de Registro:</Text>
        <TextInput
          style={styles.input}
          placeholder="DD/MM/AAAA"
          value={fechaRegistro}
          onChangeText={setFechaRegistro}
        />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Diagnóstico:</Text>
        <TextInput
          style={[styles.input, styles.inputMultilinea]}
          multiline
          value={diagnostico}
          onChangeText={setDiagnostico}
        />
      </View>

      <View style={styles.fila}>
        <Text style={styles.label}>Indicaciones generales:</Text>
        <TextInput
          style={[styles.input, styles.inputMultilinea]}
          multiline
          value={indicaciones}
          onChangeText={setIndicaciones}
        />
      </View>

      <TouchableOpacity style={styles.botonAgregar}>
        <Text style={styles.buttonText}>Agregar Medicamento</Text>
      </TouchableOpacity>

      {/* Encabezados de la tabla */}
      <View style={styles.tablaFila}>
        <Text style={styles.tablaHeader}>Medicamento</Text>
        <Text style={styles.tablaHeader}>Dosis</Text>
        <Text style={styles.tablaHeader}>Frecuencia</Text>
        <Text style={styles.tablaHeader}>Duración</Text>
        <Text style={styles.tablaHeader}>Vía</Text>
      </View>

      {/* Filas de medicamentos */}
      {medicamentos.map((med, index) => (
        <View key={index} style={styles.tablaFila}>
          <TextInput
            style={styles.tablaInput}
            value={med.medicamento}
            onChangeText={(t) => actualizarMedicamento(index, "medicamento", t)}
          />
          <TextInput
            style={styles.tablaInput}
            value={med.dosis}
            onChangeText={(t) => actualizarMedicamento(index, "dosis", t)}
          />
          <TextInput
            style={styles.tablaInput}
            value={med.frecuencia}
            onChangeText={(t) => actualizarMedicamento(index, "frecuencia", t)}
          />
          <TextInput
            style={styles.tablaInput}
            value={med.duracion}
            onChangeText={(t) => actualizarMedicamento(index, "duracion", t)}
          />
          <TextInput
            style={styles.tablaInput}
            value={med.via}
            onChangeText={(t) => actualizarMedicamento(index, "via", t)}
          />
        </View>
      ))}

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
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
  },
  icono: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
  fila: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000000",
    width: "40%",
  },
  input: {
    width: "58%",
    minHeight: 45,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#000000",
    paddingHorizontal: 10,
    color: "#000",
  },
  inputMultilinea: {
    minHeight: 80,
    textAlignVertical: "top",
    paddingTop: 10,
  },
  botonAgregar: {
    alignSelf: "flex-start",
    backgroundColor: "#020302",
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 22,
    marginBottom: 20,
  },
  tablaFila: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  tablaHeader: {
    width: "19%",
    fontSize: 11,
    fontWeight: "bold",
    color: "#000000",
    textAlign: "center",
  },
  tablaInput: {
    width: "19%",
    height: 45,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#000000",
    paddingHorizontal: 4,
    fontSize: 12,
    color: "#000000",
  },
  botonesFila: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 30,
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
    backgroundColor: "#000000",
  },
  botonGuardar: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#378633",
  },
  buttonText: {
    color: "#3f984f",
    fontSize: 16,
    fontWeight: "bold",
  },
});