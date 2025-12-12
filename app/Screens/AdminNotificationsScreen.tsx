import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";

export default function AdminNotifications() {
  const [agencies, setAgencies] = useState([
    {
      name: "Express Delivery CIV",
      email: "express.delivery@email.com",
      phone: "+237 2 20 15 24 56",
      area: "Greater Douala & Yaoundé",
      license: "LIC-CM-2025-004254",
      logo: "truck-fast",
      code: "EDIV/CM",
      status: "pending",
    },
    {
      name: "Fast Transport Services",
      email: "fasttransport@email.com",
      phone: "+237 2 20 16 76 33",
      area: "Douala Region",
      license: "LIC-CM-2025-002465",
      logo: "shipping-fast",
      code: "FTS/CM",
      status: "pending",
    },
    {
      name: "Quick Logistics",
      email: "quick.logistics@email.com",
      phone: "+237 2 20 55 66 77",
      area: "Yaoundé Region",
      license: "LIC-CM-2025-001387",
      logo: "box",
      code: "QL/CM",
      status: "pending",
    },
  ]);

  const approveAgency = (agencyName) => {
    Alert.alert(
      "Approve Agency",
      `Approve ${agencyName}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Approve",
          onPress: () => {
            setAgencies(prev =>
              prev.map(a =>
                a.name === agencyName ? { ...a, status: "approved" } : a
              )
            );
          },
        },
      ]
    );
  };

  const rejectAgency = (agencyName) => {
    Alert.prompt(
      "Reject Agency",
      `Enter rejection reason for ${agencyName}:`,
      (reason) => {
        if (reason) {
          setAgencies(prev =>
            prev.map(a =>
              a.name === agencyName ? { ...a, status: "rejected", reason } : a
            )
          );
        }
      }
    );
  };

  const pendingCount = agencies.filter(a => a.status === "pending").length;

  return (
    <ScrollView style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Notifications</Text>
          <Text style={styles.subtitle}>Pending verifications and system alerts</Text>
        </View>

        <View style={styles.countBox}>
          <Text style={styles.countText}>{pendingCount} Pending</Text>
        </View>
      </View>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>Delivery Agencies Pending Verification</Text>

      {/* Agency List */}
      {agencies.map((agency, index) => (
        <View
          key={index}
          style={[
            styles.card,
            agency.status === "approved" && styles.approvedCard,
            agency.status === "rejected" && styles.rejectedCard,
          ]}
        >
          {/* Header */}
          <View style={styles.agencyHeader}>
            <Icon name={agency.logo} size={40} color="#2E7D32" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.agencyName}>{agency.name}</Text>
              <Text style={styles.agencyContact}><Icon name="envelope" /> {agency.email}</Text>
              <Text style={styles.agencyContact}><Icon name="phone" /> {agency.phone}</Text>
            </View>
          </View>

          {/* Details */}
          <View style={styles.details}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Coverage Area</Text>
              <Text>{agency.area}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>License Number</Text>
              <Text>{agency.license}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Logo Code</Text>
              <Text>{agency.code}</Text>
            </View>
          </View>

          {/* Status Handling */}
          {agency.status === "pending" ? (
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.approveBtn}
                onPress={() => approveAgency(agency.name)}
              >
                <Icon name="check-circle" size={18} color="#fff" />
                <Text style={styles.btnText}>Approve & Record</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.rejectBtn}
                onPress={() => rejectAgency(agency.name)}
              >
                <Icon name="times-circle" size={18} color="#fff" />
                <Text style={styles.btnText}>Reject</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View
              style={[
                styles.statusBox,
                agency.status === "approved" && { backgroundColor: "#C8E6C9" },
                agency.status === "rejected" && { backgroundColor: "#FFCDD2" },
              ]}
            >
              <Icon
                name={agency.status === "approved" ? "check-circle" : "times-circle"}
                size={18}
              />
              <Text style={{ marginLeft: 8, fontWeight: "600" }}>
                {agency.status === "approved"
                  ? `Approved`
                  : `Rejected: ${agency.reason}`}
              </Text>
            </View>
          )}

        </View>
      ))}

      {/* Other Notifications */}
      <Text style={[styles.sectionTitle, { marginTop: 40 }]}>Other System Notifications</Text>

      <View style={styles.otherNotif}>
        <Icon name="exclamation-circle" size={20} color="#D32F2F" />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.notifText}>Urgent: System backup required</Text>
          <Text style={styles.time}>Today, 09:15 AM</Text>
        </View>
      </View>

      <View style={styles.otherNotif}>
        <Icon name="user-clock" size={20} color="#7B1FA2" />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.notifText}>Reminder: 5 farmer accounts pending</Text>
          <Text style={styles.time}>Yesterday, 16:30 PM</Text>
        </View>
      </View>

      <View style={styles.otherNotif}>
        <Icon name="server" size={20} color="#1976D2" />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.notifText}>System update tonight</Text>
          <Text style={styles.time}>Yesterday, 14:00 PM</Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#F8F9FA" },

  header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  title: { fontSize: 28, fontWeight: "700" },
  subtitle: { color: "#666" },

  countBox: {
    backgroundColor: "#2E7D32",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  countText: { color: "#fff", fontWeight: "600" },

  sectionTitle: { fontSize: 20, fontWeight: "700", marginBottom: 15 },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  approvedCard: { borderColor: "#2E7D32", backgroundColor: "#E8F5E9" },
  rejectedCard: { borderColor: "#D32F2F", backgroundColor: "#FFEBEE" },

  agencyHeader: { flexDirection: "row", alignItems: "center" },

  agencyName: { fontSize: 18, fontWeight: "700" },
  agencyContact: { color: "#555", marginTop: 3 },

  details: { marginTop: 15 },
  detailItem: { marginBottom: 10 },
  detailLabel: { fontWeight: "700", color: "#333" },

  actions: {
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  approveBtn: {
    flexDirection: "row",
    backgroundColor: "#2E7D32",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    justifyContent: "center",
    marginRight: 5,
  },

  rejectBtn: {
    flexDirection: "row",
    backgroundColor: "#D32F2F",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    justifyContent: "center",
    marginLeft: 5,
  },

  btnText: { color: "#fff", marginLeft: 6, fontWeight: "600" },

  statusBox: {
    marginTop: 15,
    padding: 10,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },

  otherNotif: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  notifText: { fontWeight: "600" },
  time: { color: "#777", marginTop: 3 },
});
