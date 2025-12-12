import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
} from "react-native";

export const AdminProfile = () => {
  const [editModalVisible, setEditModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatarContainer}>
            <Text style={styles.profileAvatarText}>🛡️</Text>
          </View>

          <Text style={styles.profileName}>Admin User</Text>
          <Text style={styles.profileRole}>System Administrator</Text>
          <Text style={styles.profileEmail}>✉️ admin@terraBia.com</Text>

          <View style={styles.profileStats}>
            <View style={styles.profileStatItem}>
              <Text style={styles.profileStatValue}>156</Text>
              <Text style={styles.profileStatLabel}>Deliveries</Text>
            </View>
            <View style={styles.profileStatItem}>
              <Text style={styles.profileStatValue}>48</Text>
              <Text style={styles.profileStatLabel}>Users</Text>
            </View>
            <View style={styles.profileStatItem}>
              <Text style={styles.profileStatValue}>12</Text>
              <Text style={styles.profileStatLabel}>Agencies</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => setEditModalVisible(true)}
          >
            <Text style={styles.editButtonText}>✏️ Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* CONTACT INFO */}
        <View style={styles.infoSection}>
          <Text style={styles.infoSectionTitle}>📇 Contact Information</Text>

          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Email Address</Text>
              <Text style={styles.infoValue}>admin@terraBia.com</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Phone Number</Text>
              <Text style={styles.infoValue}>+237 2 20 12 34 56</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Office Address</Text>
              <Text style={styles.infoValue}>TerraBia HQ, Douala</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Department</Text>
              <Text style={styles.infoValue}>Admin & Ops</Text>
            </View>
          </View>
        </View>

        {/* RECENT ACTIVITY */}
        <View style={styles.infoSection}>
          <Text style={styles.infoSectionTitle}>📊 Recent Activity</Text>

          <View style={styles.profileActivityItem}>
            <Text style={styles.profileActivityIcon}>👥</Text>
            <View style={styles.profileActivityContent}>
              <Text style={styles.profileActivityTitle}>New Agency Registered</Text>
              <Text style={styles.profileActivityDesc}>
                Added "Express Delivery CIV"
              </Text>
            </View>
            <Text style={styles.profileActivityTime}>2 hours ago</Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

/* ============================
   STYLES CORRIGÉS ET AJOUTÉS
=============================== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    margin: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 4,
  },

  profileAvatarContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#1976D2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  profileAvatarText: { fontSize: 40 },

  profileName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2C3E50",
  },
  profileRole: {
    fontSize: 14,
    color: "#7F8C8D",
    marginVertical: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: "#1976D2",
    marginBottom: 16,
  },

  profileStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 16,
  },
  profileStatItem: {
    alignItems: "center",
    flex: 1,
  },
  profileStatValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2C3E50",
  },
  profileStatLabel: {
    fontSize: 12,
    color: "#7F8C8D",
  },

  editButton: {
    backgroundColor: "#1976D2",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 12,
  },
  editButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },

  infoSection: {
    backgroundColor: "#fff",
    padding: 16,
    margin: 16,
    borderRadius: 16,
  },
  infoSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
    color: "#2C3E50",
  },

  infoGrid: {
    gap: 14,
  },
  infoItem: {},
  infoLabel: {
    fontSize: 13,
    color: "#7F8C8D",
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2C3E50",
  },

  profileActivityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  profileActivityIcon: { fontSize: 24, marginRight: 12 },
  profileActivityContent: { flex: 1 },
  profileActivityTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2C3E50",
  },
  profileActivityDesc: {
    fontSize: 13,
    color: "#7F8C8D",
  },
  profileActivityTime: {
    fontSize: 12,
    color: "#BDC3C7",
  },
});
