import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome, FontAwesome5, MaterialIcons } from "@expo/vector-icons";

export default function AddAgencyScreen() {
  const [agencyName, setAgencyName] = useState("Express Delivery CIV");
  const [businessType, setBusinessType] = useState("logistics");
  const [email, setEmail] = useState("express.delivery@email.com");
  const [phone, setPhone] = useState("2 20 15 24 56");
  const [website, setWebsite] = useState("");
  const [address, setAddress] = useState("");
  const [coverageArea, setCoverageArea] = useState("Greater Douala & Yaoundé");

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Add Delivery Agency</Text>
        <Text style={styles.subtitle}>Register a new delivery agency</Text>
      </View>

      {/* FORM */}
      <View style={styles.formCard}>
        {/* Title */}
        <View style={styles.sectionTitle}>
          <FontAwesome5 name="truck" size={22} color="#1e88e5" />
          <Text style={styles.sectionTitleText}>Agency Registration Form</Text>
        </View>

        {/* Agency Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FontAwesome5 name="building" size={18} color="#1e88e5" />
            <Text style={styles.sectionHeaderText}>Agency Information</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Agency Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter agency name"
              value={agencyName}
              onChangeText={setAgencyName}
            />
            <View style={styles.help}>
              <FontAwesome name="info-circle" size={14} color="#1e88e5" />
              <Text style={styles.helpText}>Official business name of the agency</Text>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Business Type *</Text>
            <TextInput
              style={styles.input}
              placeholder="Logistics Company"
              value={businessType}
              onChangeText={setBusinessType}
            />
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FontAwesome5 name="address-card" size={18} color="#1e88e5" />
            <Text style={styles.sectionHeaderText}>Contact Information</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={styles.input}
              keyboardType="email-address"
              placeholder="agency@email..."
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number *</Text>
            <View style={styles.phoneRow}>
              <View style={styles.countryCode}>
                <FontAwesome name="flag" size={16} color="#666" />
                <Text style={{ marginLeft: 8 }}>+237</Text>
              </View>

              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="2 20 12 34 56"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>
          </View>

          {/* Website */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Website (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="https://www.agency.com"
              value={website}
              onChangeText={setWebsite}
            />
          </View>

          {/* Address */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Address (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Headquarters address"
              value={address}
              onChangeText={setAddress}
            />
          </View>
        </View>

        {/* Service Details */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <FontAwesome5 name="map-marked-alt" size={18} color="#1e88e5" />
            <Text style={styles.sectionHeaderText}>Service Details</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Coverage Area *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              multiline
              value={coverageArea}
              onChangeText={setCoverageArea}
            />
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.submitButton}>
            <MaterialIcons name="check-circle" size={22} color="#fff" />
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

// STYLES
const styles = StyleSheet.create({
  container: { padding: 18, backgroundColor: "#f2f2f2" },

  header: { marginBottom: 20 },
  title: { fontSize: 22, fontWeight: "700", color: "#1e88e5" },
  subtitle: { color: "#555", marginTop: 5 },

  formCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },

  sectionTitle: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  sectionTitleText: { fontSize: 20, marginLeft: 10, fontWeight: "600" },

  section: { marginTop: 20 },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionHeaderText: { marginLeft: 10, fontSize: 16, fontWeight: "600" },

  inputGroup: { marginBottom: 18 },

  label: { marginBottom: 6, color: "#444", fontWeight: "500" },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
  },

  phoneRow: { flexDirection: "row", alignItems: "center", gap: 10 },

  countryCode: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },

  textArea: { height: 100, textAlignVertical: "top" },

  help: { flexDirection: "row", marginTop: 5, alignItems: "center" },
  helpText: { color: "#666", marginLeft: 6 },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  cancelButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    backgroundColor: "#eee",
    borderRadius: 8,
  },

  cancelText: { color: "#444", fontWeight: "500" },

  submitButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e88e5",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },

  submitText: { color: "#fff", marginLeft: 8, fontWeight: "600" },
});
