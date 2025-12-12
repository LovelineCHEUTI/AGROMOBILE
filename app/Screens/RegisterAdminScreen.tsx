import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet 
} from "react-native";
import { FontAwesome, Feather } from "@expo/vector-icons";

export default function AdminRegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [officeLocation, setOfficeLocation] = useState("");
  const [terms, setTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (
      !fullName ||
      !email ||
      !phone ||
      !password ||
      !confirmPassword ||
      password !== confirmPassword ||
      !terms
    ) {
      alert("Please fill all required fields.");
      return;
    }
    setSubmitted(true);
    setTimeout(() => alert("Admin Registered Successfully!"), 500);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#667eea" }}>
      <View style={styles.container}>

        {/* Sidebar Simulation */}
        <View style={styles.sidebar}>
          <View style={styles.logoRow}>
            <FontAwesome name="leaf" size={32} color="#fff" />
            <Text style={styles.logoText}>TerraBia</Text>
          </View>

          <Text style={styles.sidebarTitle}>Administrator Registration</Text>
          <Text style={styles.sidebarDesc}>
            Create your administrator account to manage TerraBia with full access.
          </Text>

          <View style={styles.features}>
            <Feature icon="shield" text="Full System Access & Control" />
            <Feature icon="line-chart" text="Advanced Analytics Dashboard" />
            <Feature icon="users" text="User Management Tools" />
            <Feature icon="cogs" text="System Configuration Panel" />
          </View>
        </View>

        {/* FORM ZONE */}
        <View style={styles.formArea}>

          <Text style={styles.formTitle}>Create Admin Account</Text>
          <Text style={styles.formSubtitle}>Fill the form below</Text>

          {/* FULL NAME */}
          <FormInput 
            label="Full Name" 
            icon="user" 
            value={fullName}
            onChangeText={setFullName}
          />

          {/* EMAIL */}
          <FormInput 
            label="Email Address" 
            icon="envelope" 
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          {/* PHONE */}
          <FormInput 
            label="Phone Number" 
            icon="phone" 
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          {/* PASSWORD */}
          <FormInputPassword 
            label="Password"
            value={password}
            onChangeText={setPassword}
            show={showPassword}
            toggle={() => setShowPassword(!showPassword)}
          />

          {/* CONFIRM PASSWORD */}
          <FormInputPassword 
            label="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            show={showConfirm}
            toggle={() => setShowConfirm(!showConfirm)}
          />

          {/* DEPARTMENT */}
          <FormInput 
            label="Department (Administration, IT, Support…)" 
            icon="building"
            value={department}
            onChangeText={setDepartment}
          />

          {/* OFFICE */}
          <FormInput 
            label="Office Location" 
            icon="map-marker"
            value={officeLocation}
            onChangeText={setOfficeLocation}
          />

          {/* TERMS */}
          <TouchableOpacity 
            style={styles.termsRow}
            onPress={() => setTerms(!terms)}
          >
            <View style={styles.checkbox}>
              {terms && <Feather name="check" size={18} color="#fff" />}
            </View>
            <Text style={styles.termsText}>
              I agree to the Terms of Service & Privacy Policy.
            </Text>
          </TouchableOpacity>

          {/* SUBMIT */}
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <FontAwesome name="user-plus" size={20} color="#fff" />
            <Text style={styles.submitText}>Register Admin Account</Text>
          </TouchableOpacity>

        </View>
      </View>
    </ScrollView>
  );
}

/* COMPONENTS */
const Feature = ({ icon, text }) => (
  <View style={styles.featureItem}>
    <FontAwesome name={icon} size={16} color="#fff" />
    <Text style={styles.featureText}>{text}</Text>
  </View>
);

const FormInput = ({ label, value, onChangeText, icon, ...rest }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputRow}>
      <FontAwesome name={icon} size={18} color="#777" />
      <TextInput 
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        {...rest}
      />
    </View>
  </View>
);

const FormInputPassword = ({ label, value, onChangeText, show, toggle }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputRow}>
      <FontAwesome name="lock" size={18} color="#777" />
      <TextInput 
        style={styles.input}
        secureTextEntry={!show}
        value={value}
        onChangeText={onChangeText}
      />
      <TouchableOpacity onPress={toggle}>
        <Feather 
          name={show ? "eye-off" : "eye"} 
          size={20} 
          color="#777" 
        />
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    minHeight: "100%",
  },

  /* SIDEBAR */
  sidebar: {
    width: "40%",
    backgroundColor: "#5a6dea",
    padding: 20,
    justifyContent: "center",
  },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoText: {
    fontSize: 28,
    fontWeight: "900",
    color: "#fff",
  },
  sidebarTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    marginTop: 20,
  },
  sidebarDesc: {
    color: "#eee",
    marginTop: 10,
    lineHeight: 20,
  },
  features: { marginTop: 20 },
  featureItem: { flexDirection: "row", gap: 10, marginVertical: 6 },
  featureText: { color: "#fff" },

  /* FORM */
  formArea: {
    width: "60%",
    backgroundColor: "#fff",
    padding: 25,
  },
  formTitle: { fontSize: 26, fontWeight: "700", marginBottom: 6 },
  formSubtitle: { color: "#777", marginBottom: 20 },

  inputGroup: { marginBottom: 18 },
  label: { fontWeight: "600", marginBottom: 8, color: "#333" },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#fafafa",
    gap: 10,
  },
  input: { flex: 1, fontSize: 15 },

  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    gap: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 5,
    backgroundColor: "#1976d2",
    justifyContent: "center",
    alignItems: "center",
  },
  termsText: { color: "#555", flex: 1 },

  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1976d2",
    padding: 15,
    borderRadius: 10,
    gap: 8,
  },
  submitText: { color: "white", fontSize: 16, fontWeight: "600" },
});
