import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function RoleScreen({ navigation }) {
  const roles = [
    {
      title: "Client / Acheteur",
      description: "Achetez des produits frais directement auprès des agriculteurs",
      icon: "shopping-basket",
      gradient: ["#2D9CDB", "#2F80ED"],
      features: [
        "Recherche avancée",
        "Paiements sécurisés",
        "Suivi en temps réel",
        "Commandes groupées",
        "Évaluation des vendeurs",
      ],
      screen: "RegisterCustomer",
    },
    {
      title: "Agriculteur / Producteur",
      description: "Vendez vos produits agricoles directement",
      icon: "tractor",
      gradient: ["#27AE60", "#219653"],
      features: [
        "Publication de produits",
        "Gestion des stocks",
        "Fixation des prix",
        "Tableau des ventes",
        "Accès réseau acheteurs",
      ],
      screen: "RegisterFarmer",
    },
    {
      title: "Livreur",
      description: "Transportez les produits des agriculteurs vers les clients",
      icon: "truck",
      gradient: ["#F2994A", "#F2C94C"],
      features: [
        "Itinéraires optimisés",
        "Confirmation QR code",
        "Gains en temps réel",
        "Planning flexible",
        "Notifications instantanées",
      ],
      screen: "RegisterDelivery",
    },
    {
      title: "Administrateur",
      description: "Gérez et supervisez la plateforme TERRABIA",
      icon: "user-shield",
      gradient: ["#9B51E0", "#BB6BD9"],
      features: [
        "Gestion des utilisateurs",
        "Supervision des transactions",
        "Résolution des litiges",
        "Reporting",
        "Modération",
      ],
      screen: "RegisterAdmin",
    },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F8F9FA" }}>
      {/* HERO */}
      <View style={styles.hero}>
        <Text style={styles.heroLogo}>TERRABIA</Text>
        <Text style={styles.heroTitle}>Choisissez votre rôle</Text>
        <Text style={styles.heroText}>
          Rejoignez la révolution agricole en sélectionnant votre profil.
        </Text>
      </View>

      {/* ROLES GRID */}
      <View style={styles.rolesGrid}>
        {roles.map((role, index) => (
          <View key={index} style={styles.roleCard}>
            <View style={[styles.roleIcon, { backgroundColor: role.gradient[0] }]}>
              <FontAwesome5 name={role.icon} size={28} color="#fff" />
            </View>

            <Text style={styles.roleTitle}>{role.title}</Text>
            <Text style={styles.roleDesc}>{role.description}</Text>

            <View style={{ marginTop: 10 }}>
              {role.features.map((f, i) => (
                <Text key={i} style={styles.feature}>
                  • {f}
                </Text>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.btn, { backgroundColor: role.gradient[0] }]}
              onPress={() => navigation.navigate(role.screen)}
            >
              <FontAwesome5 name="user-plus" size={18} color="#fff" />
              <Text style={styles.btnText}> S'inscrire</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* LOGIN SECTION */}
      <View style={styles.loginSection}>
        <Text style={styles.loginTitle}>Déjà un compte ?</Text>
        <Text style={styles.loginDesc}>Connectez-vous pour accéder à votre tableau de bord</Text>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: "#27AE60" }]}
          onPress={() => navigation.navigate("Login")}
        >
          <FontAwesome5 name="sign-in-alt" size={18} color="#fff" />
          <Text style={styles.btnText}> Se connecter</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Text style={styles.backHome}>← Retour à l'accueil</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingVertical: 60,
    backgroundColor: "#27AE60",
    alignItems: "center",
  },
  heroLogo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#fff",
  },
  heroTitle: {
    fontSize: 22,
    marginTop: 10,
    color: "#fff",
  },
  heroText: {
    width: "80%",
    textAlign: "center",
    color: "#fff",
    marginTop: 5,
  },
  rolesGrid: {
    padding: 20,
  },
  roleCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },
  roleIcon: {
    width: 70,
    height: 70,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 15,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 5,
  },
  roleDesc: {
    textAlign: "center",
    color: "#555",
    marginBottom: 10,
  },
  feature: {
    color: "#444",
    marginVertical: 3,
  },
  btn: {
    marginTop: 15,
    padding: 13,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  loginSection: {
    alignItems: "center",
    padding: 30,
    backgroundColor: "#fff",
  },
  loginTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  loginDesc: {
    color: "#444",
    marginVertical: 6,
  },
  backHome: {
    marginTop: 15,
    color: "#27AE60",
    fontSize: 16,
  },
});
