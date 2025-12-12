import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Image,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";

export default function DeliveryRegisterScreen() {
  const [vehicleType, setVehicleType] = useState("");
  const [documents, setDocuments] = useState(null);

  const pickDocuments = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: ["image/*", "application/pdf"],
      multiple: true,
    });
    if (!result.canceled) {
      setDocuments(result.assets);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.back}>← Retour aux rôles</Text>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>TERRABIA</Text>
        <Text style={styles.title}>Create Delivery Account</Text>
        <Text style={styles.subtitle}>Fill in your details to continue</Text>

        <View style={styles.roleBadge}>
          <Text style={styles.roleIcon}>🚚</Text>
          <Text style={styles.roleText}>Livreur / Transporteur</Text>
        </View>
      </View>

      {/* FORM */}
      {/* Nom & Email */}
      <View style={styles.row}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput placeholder="John Doe" style={styles.input} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address *</Text>
          <TextInput placeholder="your.email@example.com" style={styles.input} />
        </View>
      </View>

      {/* Phone & Address */}
      <View style={styles.row}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number *</Text>
          <TextInput placeholder="+237 6 XX XX XX XX" style={styles.input} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Address</Text>
          <TextInput placeholder="Your address" style={styles.input} />
        </View>
      </View>

      {/* VEHICLE SECTION */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informations du véhicule</Text>

        {/* Sélection véhicule */}
        <View style={styles.vehicleRow}>
          {["moto", "car", "truck"].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.vehicleOption,
                vehicleType === type && styles.vehicleSelected,
              ]}
              onPress={() => setVehicleType(type)}
            >
              <Text style={styles.vehicleIcon}>
                {type === "moto" ? "🏍️" : type === "car" ? "🚗" : "🚚"}
              </Text>
              <Text style={styles.vehicleText}>
                {type === "moto" ? "Moto" : type === "car" ? "Voiture" : "Camion"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.row}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Modèle du véhicule</Text>
            <TextInput placeholder="Yamaha 125" style={styles.input} />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Immatriculation</Text>
            <TextInput placeholder="LT 1234 AB" style={styles.input} />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Capacité de charge (kg)</Text>
            <TextInput placeholder="50" keyboardType="numeric" style={styles.input} />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Expérience (années)</Text>
            <TextInput placeholder="3" keyboardType="numeric" style={styles.input} />
          </View>
        </View>
      </View>

      {/* Zones */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Zones de travail</Text>
        <TextInput
          placeholder="Yaoundé Centre, Mvan…"
          style={styles.input}
        />
      </View>

      {/* DOCUMENTS */}
      <Text style={styles.label}>Documents Requis *</Text>

      <View style={styles.docBox}>
        <Text style={styles.docTitle}>Documents à fournir :</Text>
        <Text>• Permis de conduire valide</Text>
        <Text>• Carte grise du véhicule</Text>
        <Text>• Assurance du véhicule</Text>
        <Text>• Photo du véhicule</Text>
      </View>

      <TouchableOpacity style={styles.uploadArea} onPress={pickDocuments}>
        <Text style={styles.uploadIcon}>☁️⬆️</Text>
        <Text>Cliquez pour télécharger vos documents</Text>
        <Text style={styles.uploadHint}>JPG, PNG, PDF (max 5 MB)</Text>
      </TouchableOpacity>

      {documents && (
        <View style={styles.docPreview}>
          {documents.map((doc, i) => (
            <Text key={i}>📄 {doc.name}</Text>
          ))}
        </View>
      )}

      {/* SUBMIT */}
      <TouchableOpacity style={styles.submitBtn}>
        <Text style={styles.submitText}>Créer mon Compte</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#f5f7fa" },

  back: { color: "#444", marginBottom: 20 },
  header: { alignItems: "center", marginBottom: 40 },
  logo: { fontSize: 32, fontWeight: "bold", color: "#F2994A" },
  title: { fontSize: 22, fontWeight: "600", marginTop: 10 },
  subtitle: { color: "#777", marginBottom: 10 },

  roleBadge: {
    flexDirection: "row",
    backgroundColor: "#FDEAD3",
    padding: 10,
    borderRadius: 20,
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  roleIcon: { fontSize: 18 },
  roleText: { color: "#F2994A", fontWeight: "600" },

  row: { flexDirection: "row", gap: 15, marginBottom: 15 },
  inputGroup: { flex: 1 },
  label: { marginBottom: 5, fontWeight: "500", color: "#333" },
  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },

  section: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginVertical: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#F2994A",
  },
  sectionTitle: { fontWeight: "600", fontSize: 16, marginBottom: 15 },

  vehicleRow: { flexDirection: "row", gap: 10 },
  vehicleOption: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#ccc",
    borderRadius: 10,
    alignItems: "center",
    padding: 15,
  },
  vehicleSelected: { borderColor: "#F2994A", backgroundColor: "#FFF3E2" },
  vehicleIcon: { fontSize: 30 },
  vehicleText: { marginTop: 5, fontWeight: "500" },

  docBox: {
    backgroundColor: "#FFF9F0",
    borderWidth: 1,
    borderColor: "#F2994A",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  docTitle: { fontWeight: "600", color: "#F2994A", marginBottom: 10 },

  uploadArea: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 25,
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  uploadIcon: { fontSize: 30, marginBottom: 10 },
  uploadHint: { fontSize: 12, color: "#777", marginTop: 5 },

  submitBtn: {
    backgroundColor: "#F2994A",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  submitText: { textAlign: "center", color: "white", fontWeight: "600" },

  docPreview: { marginTop: 10 },
});
