import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
} from "react-native";
import { FontAwesome, MaterialIcons, Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function AdminLoginScreen() {
  const [email, setEmail] = useState("admin@terraBia.com");
  const [password, setPassword] = useState("Admin@123456");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [show2FA, setShow2FA] = useState(false);
  const [twoFACode, setTwoFACode] = useState("");

  const handleLogin = () => {
    if (email === "admin@terraBia.com" && password === "Admin@123456") {
      setShow2FA(true);
    } else {
      alert("Invalid credentials");
    }
  };

  const verify2FA = () => {
    if (twoFACode.length === 6) {
      alert("Login Successful!");
    } else {
      alert("Invalid 2FA Code");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* LEFT SIDEBAR */}
      <LinearGradient
        colors={["#1976d2", "#26a69a"]}
        style={styles.sidebar}
      >
        <View style={styles.logoBox}>
          <FontAwesome name="leaf" size={40} color="#fff" />
          <Text style={styles.brand}>TerraBia</Text>
        </View>

        <Text style={styles.sidebarTitle}>Administrator Portal</Text>
        <Text style={styles.sidebarText}>
          Access the full TerraBia administration dashboard with complete
          management control.
        </Text>

        <View style={styles.featureItem}>
          <MaterialIcons name="dashboard" size={22} color="#fff" />
          <Text style={styles.featureText}>Comprehensive Dashboard</Text>
        </View>

        <View style={styles.featureItem}>
          <FontAwesome name="users" size={22} color="#fff" />
          <Text style={styles.featureText}>User Management</Text>
        </View>

        <View style={styles.featureItem}>
          <MaterialIcons name="analytics" size={22} color="#fff" />
          <Text style={styles.featureText}>Advanced Analytics</Text>
        </View>

        <View style={styles.featureItem}>
          <Feather name="settings" size={22} color="#fff" />
          <Text style={styles.featureText}>System Configuration</Text>
        </View>
      </LinearGradient>

      {/* MAIN LOGIN SECTION */}
      <View style={styles.main}>
        <Text style={styles.title}>Admin Login</Text>
        <Text style={styles.subtitle}>
          Enter your credentials to access the admin panel
        </Text>

        <View style={styles.alertBox}>
          <MaterialIcons name="warning" size={20} color="#f57c00" />
          <Text style={styles.alertText}>
            Restricted access — Authorized administrators only
          </Text>
        </View>

        {/* Email */}
        <Text style={styles.label}>Email Address</Text>
        <View style={styles.inputBox}>
          <MaterialIcons name="email" size={20} color="#666" />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="admin@TerraBia.com"
          />
        </View>

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputBox}>
          <Feather name="key" size={20} color="#666" />
          <TextInput
            style={styles.input}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Feather
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        </View>

        {/* Remember me */}
        <View style={styles.rowBetween}>
          <View style={styles.row}>
            <Switch value={remember} onValueChange={setRemember} />
            <Text style={styles.rememberText}>Remember me</Text>
          </View>
          <Text style={styles.link}>Forgot Password?</Text>
        </View>

        {/* 2FA SECTION */}
        {show2FA && (
          <View style={styles.twoFABox}>
            <Text style={styles.twoFATitle}>Two-Factor Authentication</Text>
            <Text style={styles.twoFAText}>
              Enter the 6-digit code from your authenticator app
            </Text>

            <TextInput
              value={twoFACode}
              onChangeText={setTwoFACode}
              keyboardType="numeric"
              maxLength={6}
              style={styles.twoFAInput}
            />

            <TouchableOpacity style={styles.loginBtn} onPress={verify2FA}>
              <Text style={styles.loginText}>Verify</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* LOGIN BTN */}
        {!show2FA && (
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginText}>Login to Dashboard</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.footerText}>
          Need an admin account?{" "}
          <Text style={styles.footerLink}>Register here</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f3f4f6",
  },

  sidebar: {
    padding: 25,
    alignItems: "flex-start",
  },

  logoBox: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    marginTop: 40,
    gap: 10,
  },

  brand: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },

  sidebarTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 20,
  },

  sidebarText: {
    color: "#e0f2f1",
    fontSize: 14,
    marginTop: 10,
    marginBottom: 20,
  },

  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 10,
  },

  featureText: {
    color: "#fff",
    fontSize: 15,
  },

  main: {
    padding: 25,
    backgroundColor: "white",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },

  alertBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff3e0",
    borderLeftWidth: 4,
    borderLeftColor: "#f57c00",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    gap: 10,
  },

  alertText: {
    color: "#444",
    fontSize: 13,
  },

  label: {
    color: "#333",
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 5,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 12,
    gap: 10,
  },

  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  rememberText: {
    fontSize: 14,
    color: "#444",
  },

  link: {
    color: "#1976d2",
    fontWeight: "600",
  },

  loginBtn: {
    backgroundColor: "#1976d2",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  loginText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },

  twoFABox: {
    backgroundColor: "#e8f5e9",
    padding: 20,
    borderRadius: 10,
    marginTop: 15,
  },

  twoFATitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2e7d32",
  },

  twoFAText: {
    fontSize: 13,
    marginTop: 5,
    color: "#2e7d32",
  },

  twoFAInput: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    marginTop: 15,
    borderRadius: 10,
    padding: 12,
    fontSize: 22,
    textAlign: "center",
    letterSpacing: 10,
  },

  footerText: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 14,
  },

  footerLink: {
    color: "#1976d2",
    fontWeight: "600",
  },
});
