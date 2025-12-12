import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [terms, setTerms] = useState(false);
  const [newsletter, setNewsletter] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);

  // -------------------------
  // 🔥 Force du mot de passe
  // -------------------------
  const getPasswordStrength = () => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 2) return { label: "Faible", color: "#EB5757", width: "25%" };
    if (strength <= 4) return { label: "Moyen", color: "#F2994A", width: "50%" };
    if (strength <= 5) return { label: "Bon", color: "#F2C94C", width: "75%" };

    return { label: "Fort", color: "#27AE60", width: "100%" };
  };

  const passwordStrength = getPasswordStrength();

  // -------------------------
  // 🔥 Soumission formulaire
  // -------------------------
  const handleSubmit = () => {
    if (!fullName) return alert("Veuillez entrer votre nom complet");
    if (!email.includes("@")) return alert("Veuillez entrer un email valide");
    if (!phone) return alert("Veuillez entrer un numéro de téléphone");
    if (password.length < 8) return alert("Le mot de passe doit contenir au moins 8 caractères");
    if (password !== confirmPassword) return alert("Les mots de passe ne correspondent pas");
    if (!terms) return alert("Veuillez accepter les conditions");

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Compte créé avec succès !");
    }, 2000);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        
        <Text style={styles.logo}>TERRABIA</Text>
        <Text style={styles.title}>Create Customer Account</Text>
        <Text style={styles.subtitle}>Fill in your details to continue</Text>

        {/* ------------------- */}
        {/* Nom + Email */}
        {/* ------------------- */}
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="John Doe"
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          <View style={styles.col}>
            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={styles.input}
              placeholder="your.email@example.com"
              value={email}
              onChangeText={setEmail}
            />
          </View>
        </View>

        {/* ------------------- */}
        {/* Téléphone */}
        {/* ------------------- */}
        <Text style={styles.label}>Phone Number *</Text>
        <TextInput
          style={styles.input}
          placeholder="+237 6 12 34 56 78"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        {/* ------------------- */}
        {/* Adresse */}
        {/* ------------------- */}
        <Text style={styles.label}>Delivery Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Your delivery address"
          value={address}
          onChangeText={setAddress}
        />

        {/* ------------------- */}
        {/* Mot de passe */}
        {/* ------------------- */}
        <View style={styles.row}>
          <View style={styles.col}>
            <Text style={styles.label}>Password *</Text>

            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.input}
                placeholder="Create a strong password"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color="#777"
                />
              </TouchableOpacity>
            </View>

            {/* Barre de force */}
            {password.length > 0 && (
              <>
                <View style={styles.strengthBarBg}>
                  <View
                    style={[
                      styles.strengthBar,
                      { backgroundColor: passwordStrength.color, width: passwordStrength.width },
                    ]}
                  />
                </View>
                <Text style={{ color: passwordStrength.color, textAlign: "right" }}>
                  {passwordStrength.label}
                </Text>
              </>
            )}
          </View>

          {/* Confirmation */}
          <View style={styles.col}>
            <Text style={styles.label}>Confirm Password *</Text>

            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.input}
                placeholder="Re-enter password"
                secureTextEntry={!showConfirm}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirm(!showConfirm)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showConfirm ? "eye-off" : "eye"}
                  size={20}
                  color="#777"
                />
              </TouchableOpacity>
            </View>

            {confirmPassword.length > 0 && (
              <Text style={{ color: password === confirmPassword ? "#27AE60" : "#EB5757" }}>
                {password === confirmPassword
                  ? "✓ Les mots de passe correspondent"
                  : "✗ Les mots de passe ne correspondent pas"}
              </Text>
            )}
          </View>
        </View>

        {/* ------------------- */}
        {/* Conditions */}
        {/* ------------------- */}
        <View style={styles.checkContainer}>
          <TouchableOpacity onPress={() => setTerms(!terms)} style={styles.checkbox}>
            <Ionicons
              name={terms ? "checkbox" : "square-outline"}
              size={22}
              color="#2D9CDB"
            />
          </TouchableOpacity>
          <Text style={styles.checkLabel}>
            J'accepte les Conditions d'utilisation et la Politique de confidentialité.
          </Text>
        </View>

        <View style={styles.checkContainer}>
          <TouchableOpacity
            onPress={() => setNewsletter(!newsletter)}
            style={styles.checkbox}
          >
            <Ionicons
              name={newsletter ? "checkbox" : "square-outline"}
              size={22}
              color="#2D9CDB"
            />
          </TouchableOpacity>
          <Text style={styles.checkLabel}>
            Je souhaite recevoir des offres promotionnelles.
          </Text>
        </View>

        {/* ------------------- */}
        {/* Bouton Create */}
        {/* ------------------- */}
        <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <>
              <Ionicons name="person-add" size={18} color="#fff" />
              <Text style={styles.btnText}>Create Account</Text>
            </>
          )}
        </TouchableOpacity>

        <Text style={styles.loginLink}>
          Already have an account? <Text style={styles.loginText}>Sign In</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

// =====================================
// 🎨 STYLES
// =====================================
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#eef3f9",
  },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 15,
    elevation: 4,
  },
  logo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2D9CDB",
    textAlign: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
  },
  label: {
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cfd6e1",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  col: {
    flex: 1,
  },
  passwordContainer: {
    position: "relative",
  },
  eyeIcon: {
    position: "absolute",
    right: 10,
    top: 14,
  },
  strengthBarBg: {
    height: 5,
    backgroundColor: "#ddd",
    borderRadius: 5,
    marginTop: 8,
  },
  strengthBar: {
    height: "100%",
    borderRadius: 5,
  },
  checkContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 20,
  },
  checkbox: {
    marginRight: 8,
  },
  checkLabel: {
    flex: 1,
    fontSize: 13,
    color: "#555",
  },
  btn: {
    backgroundColor: "#2D9CDB",
    marginTop: 25,
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
  loginLink: {
    textAlign: "center",
    marginTop: 20,
  },
  loginText: {
    color: "#2D9CDB",
    fontWeight: "600",
  },
});
