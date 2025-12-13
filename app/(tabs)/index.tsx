// screens/HomeScreen.js
import { Link } from "expo-router";
import React from "react";
import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 as Icon } from "@expo/vector-icons";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>TERRABIA</Text>
        <Text style={styles.tagline}>L'économie agricole, réinventée</Text>
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          Welcome to <Text style={styles.highlight}>TERRABIA</Text>
        </Text>
        <Text style={styles.heroMain}>Multi-vendor agricultural marketplace.</Text>
        <Text style={styles.heroSubtitle}>
          Shop from multiple farmers, pay once, receive everything together.
        </Text>

        <View style={styles.heroButtons}>
          <Link href="/(tabs)/explore" asChild>
            <TouchableOpacity
              style={styles.btnPrimary}
            >
              <Icon name="play-circle" size={16} color="#fff" />
              <Text style={styles.btnText}> Get Started</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/admin" asChild>
            <TouchableOpacity
              style={styles.btnSecondary}
            >
              <Icon name="sign-in-alt" size={16} color="#1a237e" />
              <Text style={styles.btnSecondaryText}> Sign in</Text>
            </TouchableOpacity>
          </Link>
        </View>

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
          }}
          style={styles.heroImage}
        />
      </View>

      {/* Features Section */}
      <View style={styles.features}>
        <Text style={styles.sectionHeader}>
          Comment TERRABIA transforme l'agriculture
        </Text>
        <Text style={styles.sectionSubHeader}>
          Une plateforme complète pour tous les acteurs de la chaîne agricole
        </Text>

        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <Icon name="tractor" size={30} color="#1a237e" />
            <Text style={styles.featureTitle}>Pour les Agriculteurs</Text>
            <Text style={styles.featureDesc}>
              Vendez vos produits directement aux acheteurs, gérez vos stocks et
              fixez vos prix en temps réel.
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Icon name="shopping-basket" size={30} color="#1a237e" />
            <Text style={styles.featureTitle}>Pour les Acheteurs</Text>
            <Text style={styles.featureDesc}>
              Achetez auprès de multiple agriculteurs, payez une seule fois et
              recevez tout ensemble.
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Icon name="truck" size={30} color="#1a237e" />
            <Text style={styles.featureTitle}>Pour les Livreurs</Text>
            <Text style={styles.featureDesc}>
              Optimisez vos trajets avec notre système intelligent de
              géolocalisation et augmentez vos gains.
            </Text>
          </View>
        </View>
      </View>

      {/* Admin Access Section */}
      <View style={styles.adminAccess}>
        <Text style={styles.adminTitle}>
          <Icon name="user-shield" size={20} color="#fff" /> Accès Administrateur
        </Text>
        <Text style={styles.adminDesc}>
          Pour les administrateurs système : accédez au tableau de bord de
          gestion pour superviser la plateforme, gérer les utilisateurs et
          configurer les paramètres système.
        </Text>
        <Link href="/admin" asChild>
          <TouchableOpacity
            style={styles.adminBtn}
          >
            <Icon name="sign-in-alt" size={16} color="#1a237e" />
            <Text style={styles.adminBtnText}> Connexion Admin</Text>
          </TouchableOpacity>
        </Link>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerLogo}>TERRABIA</Text>
        <Text style={styles.footerDesc}>Multi-vendor agricultural marketplace</Text>
        <Text style={styles.footerDesc}>L'économie agricole, réinventée</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { alignItems: "center", padding: 20, backgroundColor: "#283593" },
  logo: { fontSize: 28, color: "#fff", fontWeight: "700" },
  tagline: { color: "#fff", fontSize: 14, marginTop: 4 },
  hero: { alignItems: "center", padding: 20 },
  heroTitle: { fontSize: 20, fontWeight: "600", textAlign: "center" },
  highlight: { color: "#1a237e", fontWeight: "700" },
  heroMain: { fontSize: 24, fontWeight: "700", marginVertical: 10, textAlign: "center" },
  heroSubtitle: { fontSize: 16, textAlign: "center", maxWidth: 300, color: "#333", marginBottom: 15 },
  heroButtons: { flexDirection: "row", marginBottom: 15 },
  btnPrimary: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a237e",
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginRight: 10,
  },
  btnText: { color: "#fff", fontWeight: "500", marginLeft: 5 },
  btnSecondary: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#1a237e",
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  btnSecondaryText: { color: "#1a237e", fontWeight: "500", marginLeft: 5 },
  heroImage: { width: 300, height: 200, borderRadius: 10, marginTop: 10 },
  features: { padding: 20, backgroundColor: "#f5f5f5" },
  sectionHeader: { fontSize: 20, fontWeight: "700", marginBottom: 5, textAlign: "center" },
  sectionSubHeader: { fontSize: 14, textAlign: "center", marginBottom: 20 },
  featuresGrid: { flexDirection: "column" },
  featureCard: { backgroundColor: "#fff", padding: 15, borderRadius: 10, alignItems: "center", marginBottom: 15 },
  featureTitle: { fontWeight: "600", fontSize: 16, marginTop: 10 },
  featureDesc: { fontSize: 14, textAlign: "center", marginTop: 5 },
  adminAccess: { backgroundColor: "#1a237e", padding: 20, borderRadius: 10, alignItems: "center", marginTop: 20 },
  adminTitle: { fontSize: 20, fontWeight: "600", color: "#fff", marginBottom: 10 },
  adminDesc: { color: "#fff", textAlign: "center", marginBottom: 15 },
  adminBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", padding: 10, paddingHorizontal: 20, borderRadius: 25 },
  adminBtnText: { color: "#1a237e", fontWeight: "500", marginLeft: 5 },
  footer: { padding: 20, alignItems: "center", backgroundColor: "#283593" },
  footerLogo: { fontSize: 20, fontWeight: "700", color: "#fff" },
  footerDesc: { color: "#fff", fontSize: 14 },
});
