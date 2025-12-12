import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [role, setRole] = useState("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const roles = {
    customer: { label: "Client", icon: "shopping-basket" },
    farmer: { label: "Agriculteur", icon: "tractor" },
    delivery: { label: "Livreur", icon: "truck" },
    admin: { label: "Administrateur", icon: "user-shield" },
  };

  // Charger le dernier utilisateur
  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem("terrabia_user");
      if (saved) {
        const parsed = JSON.parse(saved);
        setRole(parsed.role);
        setEmail(parsed.email);
      }
    })();
  }, []);

  const handleLogin = async () => {
    if (!email) return Alert.alert("Erreur", "Veuillez entrer votre email");
    if (!password) return Alert.alert("Erreur", "Veuillez entrer votre mot de passe");

    setLoading(true);

    setTimeout(async () => {
      setLoading(false);

      const saved = await AsyncStorage.getItem("terrabia_user");

      if (saved) {
        const user = JSON.parse(saved);

        if (user.role !== role) {
          return Alert.alert(
            "Erreur",
            `Ce compte n'est pas un compte ${roles[role].label}`
          );
        }
      }

      // Sauvegarde utilisateur
      const newUser = {
        role,
        email,
        loggedInAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem("terrabia_user", JSON.stringify(newUser));

      Alert.alert("Connexion réussie !", `Bienvenue ${roles[role].label}`);

      // Redirection
      const dashboards = {
        customer: "BuyerDashboard",
        farmer: "FarmerDashboard",
        delivery: "DeliveryDashboard",
        admin: "AdminDashboard",
      };

      navigation.navigate(dashboards[role] || "Home");
    }, 1500);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        {/* Logo */}
        <Text style={styles.logo}>TERRABIA</Text>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to your TERRABIA account</Text>

        {/* Rôle */}
        <View style={styles.roleContainer}>
          <Text style={styles.roleTitle}>Select your account type</Text>
          <View style={styles.roleButtons}>
            {Object.keys(roles).map((key) => (
              <TouchableOpacity
                key={key}
                style={[
                  styles.roleButton,
                  role === key && styles.activeRole,
                ]}
                onPress={() => setRole(key)}
              >
                <FontAwesome5
                  name={roles[key].icon}
                  size={16}
                  color={role === key ? "#27AE60" : "#333"}
                />
                <Text
                  style={[
                    styles.roleLabel,
                    role === key && { color: "#27AE60" },
                  ]}
                >
                  {roles[key].label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Email */}
        <Text style={styles.label}>Email Address or Phone Number</Text>
        <TextInput
          placeholder="your.email@example.com"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        {/* Password */}
        <Text style={styles.label}>Enter your password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Your password"
            style={[styles.input, { flex: 1 }]}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeBtn}
          >
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        </View>

        {/* Remember */}
        <TouchableOpacity
          onPress={() => setRemember(!remember)}
          style={styles.rememberContainer}
        >
          <Ionicons
            name={remember ? "checkbox" : "square-outline"}
            size={22}
            color="#27AE60"
          />
          <Text style={styles.rememberText}>Remember me</Text>
        </TouchableOpacity>

        {/* Login */}
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          {loading ? (
            <ActivityIndicator size="small" />
          ) : (
            <Text style={styles.loginText}>Sign in</Text>
          )}
        </TouchableOpacity>

        {/* Register */}
        <Text style={styles.registerText}>
          Don't have an account?{" "}
          <Text
            style={styles.registerLink}
            onPress={() => navigation.navigate("RegisterRole")}
          >
            Create one now
          </Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 80,
    backgroundColor: "#f5f7fa",
    flexGrow: 1,
  },
  card: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 15,
    elevation: 5,
  },
  logo: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    color: "#27AE60",
  },
  title: {
    fontSize: 26,
    textAlign: "center",
    marginTop: 10,
    fontWeight: "600",
    color: "#222",
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },
  roleContainer: {
    marginVertical: 15,
  },
  roleTitle: {
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 10,
    fontSize: 16,
  },
  roleButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  roleButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    margin: 5,
    gap: 5,
  },
  activeRole: {
    borderColor: "#27AE60",
    backgroundColor: "rgba(39,174,96,0.1)",
  },
  roleLabel: {
    fontSize: 14,
    color: "#333",
  },
  label: {
    marginTop: 15,
    marginBottom: 5,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    borderRadius: 8,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  eyeBtn: {
    padding: 10,
  },
  rememberContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },
  rememberText: {
    marginLeft: 10,
    color: "#555",
  },
  loginBtn: {
    backgroundColor: "#27AE60",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  loginText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
  registerText: {
    textAlign: "center",
    marginTop: 20,
    color: "#666",
  },
  registerLink: {
    color: "#27AE60",
    fontWeight: "700",
  },
});
