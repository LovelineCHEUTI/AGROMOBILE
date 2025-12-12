import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import * as DocumentPicker from "expo-document-picker";
import { MaterialCommunityIcons, FontAwesome } from "@expo/vector-icons";

export default function FarmerRegisterScreen() {
  const [farmName, setFarmName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [farmAddress, setFarmAddress] = useState("");
  const [farmType, setFarmType] = useState("");
  const [farmSize, setFarmSize] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [secure, setSecure] = useState(true);
  const [secureConfirm, setSecureConfirm] = useState(true);

  const [files, setFiles] = useState([]);

  // Password strength
  const getPasswordStrength = () => {
    if (password.length < 4) return { label: "Faible", color: "red", width: "25%" };
    if (password.length < 6) return { label: "Moyen", color: "orange", width: "50%" };
    if (password.length < 8) return { label: "Bon", color: "gold", width: "75%" };
    return { label: "Fort", color: "green", width: "100%" };
  };

  const pickDocuments = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      multiple: true,
      copyToCacheDirectory: true,
      type: ["image/*", "application/pdf"]
    });

    if (result.type !== "cancel") {
      setFiles([...files, result]);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>TERRABIA</Text>
      <Text style={styles.title}>Create Farmer Account</Text>
      <Text style={styles.subtitle}>Fill in your details to continue</Text>

      <View style={styles.badge}>
        <FontAwesome name="tractor" size={20} color="#27AE60" />
        <Text style={styles.badgeText}>Agriculteur / Producteur</Text>
      </View>

      {/* FARM INFO */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informations de la ferme</Text>

        <TextInput
          style={styles.input}
          placeholder="Farm Name"
          value={farmName}
          onChangeText={setFarmName}
        />

        <View style={styles.row}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Contact Person Name *"
            value={contactName}
            onChangeText={setContactName}
          />

          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Email Address *"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.row}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Phone Number *"
            value={phone}
            onChangeText={setPhone}
          />

          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Farm Address"
            value={farmAddress}
            onChangeText={setFarmAddress}
          />
        </View>
      </View>

      {/* SELECT + SIZE */}
      <View style={styles.row}>
        <View style={[styles.pickerContainer, { flex: 1 }]}>
          <Picker
            selectedValue={farmType}
            onValueChange={(itemValue) => setFarmType(itemValue)}
          >
            <Picker.Item label="Type d'exploitation" value="" />
            <Picker.Item label="Maraîchage" value="vegetables" />
            <Picker.Item label="Arboriculture" value="fruits" />
            <Picker.Item label="Céréales" value="cereals" />
            <Picker.Item label="Élevage" value="livestock" />
            <Picker.Item label="Polyculture" value="mixed" />
            <Picker.Item label="Autre" value="other" />
          </Picker>
        </View>

        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Superficie (ha)"
          value={farmSize}
          onChangeText={setFarmSize}
          keyboardType="numeric"
        />
      </View>

      {/* PASSWORD */}
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.input}
              placeholder="Password *"
              secureTextEntry={secure}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setSecure(!secure)} style={styles.eye}>
              <MaterialCommunityIcons
                name={secure ? "eye" : "eye-off"}
                size={22}
                color="gray"
              />
            </TouchableOpacity>
          </View>

          {/* Strength bar */}
          <View style={styles.strengthBar}>
            <View
              style={{
                width: getPasswordStrength().width,
                backgroundColor: getPasswordStrength().color,
                height: 5,
                borderRadius: 10
              }}
            />
          </View>
          <Text style={styles.strengthLabel}>{getPasswordStrength().label}</Text>
        </View>

        <View style={{ flex: 1 }}>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.input}
              placeholder="Confirm Password *"
              secureTextEntry={secureConfirm}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity
              onPress={() => setSecureConfirm(!secureConfirm)}
              style={styles.eye}
            >
              <MaterialCommunityIcons
                name={secureConfirm ? "eye" : "eye-off"}
                size={22}
                color="gray"
              />
            </TouchableOpacity>
          </View>

          {confirmPassword.length > 0 && (
            <Text style={{ color: confirmPassword === password ? "green" : "red" }}>
              {confirmPassword === password ? "Passwords match" : "Passwords do not match"}
            </Text>
          )}
        </View>
      </View>

      {/* FILE UPLOAD */}
      <View style={styles.uploadBox}>
        <TouchableOpacity onPress={pickDocuments} style={styles.uploadButton}>
          <MaterialCommunityIcons name="cloud-upload" size={40} color="gray" />
          <Text>Upload documents (Optional)</Text>
        </TouchableOpacity>

        {files.map((f, index) => (
          <Text key={index} style={{ fontSize: 12, marginTop: 5 }}>
            📄 {f.name}
          </Text>
        ))}
      </View>

      {/* SUBMIT */}
      <TouchableOpacity style={styles.submit}>
        <Text style={styles.submitText}>Create Account</Text>
      </TouchableOpacity>

      <Text style={styles.loginText}>
        Already have an account? <Text style={{ color: "#27AE60" }}>Sign In</Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#f5f7fa" },
  logo: { fontSize: 28, fontWeight: "bold", color: "#27AE60", textAlign: "center" },
  title: { fontSize: 22, textAlign: "center", marginTop: 10, fontWeight: "600" },
  subtitle: { textAlign: "center", color: "gray", marginBottom: 20 },
  badge: {
    flexDirection: "row",
    alignSelf: "center",
    backgroundColor: "rgba(39,174,96,0.1)",
    padding: 8,
    borderRadius: 20,
    marginBottom: 20
  },
  badgeText: { marginLeft: 5, color: "#27AE60" },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    elevation: 3,
    marginBottom: 20
  },
  sectionTitle: { fontSize: 18, marginBottom: 10, fontWeight: "600" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10
  },
  row: { flexDirection: "row", gap: 10 },
  pickerContainer: {
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10
  },
  passwordContainer: { position: "relative" },
  eye: { position: "absolute", right: 15, top: 18 },
  strengthBar: { width: "100%", backgroundColor: "#ddd", height: 5, borderRadius: 10 },
  strengthLabel: { fontSize: 12, marginTop: 5 },
  uploadBox: {
    backgroundColor: "#F8F9FA",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20
  },
  uploadButton: { alignItems: "center" },
  submit: {
    backgroundColor: "#27AE60",
    padding: 15,
    borderRadius: 10,
    alignItems: "center"
  },
  submitText: { color: "white", fontWeight: "bold", fontSize: 16 },
  loginText: { textAlign: "center", marginTop: 20, color: "gray" }
});
