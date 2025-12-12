import React from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from "react-native";
import { Ionicons, FontAwesome5, MaterialIcons } from "@expo/vector-icons";

export default function FarmerDashboard() {
  return (
    <View style={styles.container}>
      {/* Sidebar (mobile version = top bar) */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <FontAwesome5 name="leaf" size={24} color="#4CAF50" />
          <Text style={styles.logoText}>TerraBia</Text>
        </View>

        <View style={styles.userRow}>
          <FontAwesome5 name="user-circle" size={40} color="#444" />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.userName}>Jean Dupont</Text>
            <Text style={styles.userRole}>Farmer</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={14} color="#666" />
              <Text style={styles.locationText}>Abidjan, Cocody</Text>
            </View>
          </View>
        </View>
      </View>

      {/* MAIN CONTENT */}
      <ScrollView style={styles.main}>
        <Text style={styles.title}>Farmer Dashboard</Text>
        <Text style={styles.subtitle}>Welcome back! Here's your farming overview</Text>

        {/* Search + Actions */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color="#888" />
            <TextInput placeholder="Search products, orders..." style={styles.searchInput} />
          </View>

          <TouchableOpacity style={styles.addBtn}>
            <Ionicons name="add" size={18} color="#fff" />
            <Text style={styles.addBtnText}>Add Product</Text>
          </TouchableOpacity>

          <View style={styles.notification}>
            <Ionicons name="notifications" size={22} color="#444" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </View>
        </View>

        {/* Stats cards */}
        <View style={styles.cardsRow}>
          {stats.map((item, index) => (
            <View key={index} style={styles.card}>
              <View style={[styles.cardIcon, { backgroundColor: item.bg }]}>
                <FontAwesome5 name={item.icon} size={20} color={item.color} />
              </View>
              <Text style={styles.cardValue}>{item.value}</Text>
              <Text style={styles.cardLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* Products Section */}
        <Text style={styles.sectionTitle}>Popular Products</Text>
        <View style={styles.productsGrid}>
          {products.map((p, idx) => (
            <View key={idx} style={styles.productCard}>
              <FontAwesome5 name={p.icon} size={30} color="#4CAF50" />
              <Text style={styles.productName}>{p.name}</Text>
              <Text style={styles.productCategory}>{p.category}</Text>

              <View style={styles.productStats}>
                <View style={styles.statItem}>
                  <Ionicons name="cart" size={14} color="#444" />
                  <Text style={styles.statText}>{p.sold} sold</Text>
                </View>

                <View style={styles.statItem}>
                  <Ionicons name="star" size={14} color="#FF9800" />
                  <Text style={styles.statText}>{p.rating}</Text>
                </View>
              </View>

              <Text style={styles.price}>{p.price}</Text>

              <TouchableOpacity style={styles.editBtn}>
                <FontAwesome5 name="edit" size={14} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

/* -------- MOCK DATA (you can replace later) -------- */
const stats = [
  { value: "24", label: "Total Orders", icon: "shopping-cart", bg: "#E3F2FD", color: "#1976D2" },
  { value: "15", label: "Active Products", icon: "seedling", bg: "#F3E5F5", color: "#7B1FA2" },
  { value: "245,500", label: "Total Earnings (FCFA)", icon: "wallet", bg: "#E8F5E9", color: "#388E3C" },
  { value: "4.8", label: "Average Rating", icon: "star", bg: "#FFF3E0", color: "#F57C00" },
];

const products = [
  { name: "Fresh Tomatoes", category: "Vegetables", sold: 45, rating: 4.5, price: "1,500 FCFA/kg", icon: "apple-alt" },
  { name: "Green Peppers", category: "Vegetables", sold: 32, rating: 4.7, price: "2,000 FCFA/kg", icon: "pepper-hot" },
  { name: "Organic Lemons", category: "Fruits", sold: 28, rating: 4.9, price: "800 FCFA/kg", icon: "lemon" },
  { name: "Fresh Carrots", category: "Vegetables", sold: 50, rating: 4.6, price: "1,200 FCFA/kg", icon: "carrot" },
];

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  header: { padding: 20, backgroundColor: "#fff", elevation: 2 },
  logoRow: { flexDirection: "row", alignItems: "center" },
  logoText: { fontSize: 22, fontWeight: "bold", marginLeft: 8 },
  userRow: { flexDirection: "row", alignItems: "center", marginTop: 15 },
  userName: { fontSize: 18, fontWeight: "600" },
  userRole: { color: "#4CAF50", marginTop: 2 },
  locationRow: { flexDirection: "row", alignItems: "center", marginTop: 3 },
  locationText: { marginLeft: 4, color: "#666" },

  main: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold" },
  subtitle: { color: "#666", marginBottom: 20 },

  searchRow: { flexDirection: "row", alignItems: "center" },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  searchInput: { marginLeft: 8, flex: 1 },

  addBtn: {
    backgroundColor: "#4CAF50",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
  },
  addBtnText: { color: "#fff", marginLeft: 5 },

  notification: { marginLeft: 10 },
  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "red",
    paddingHorizontal: 6,
    borderRadius: 10,
  },
  badgeText: { color: "#fff", fontSize: 10 },

  cardsRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 20 },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    marginRight: "4%",
  },
  cardIcon: {
    padding: 10,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  cardValue: { marginTop: 10, fontSize: 22, fontWeight: "bold" },
  cardLabel: { color: "#777" },

  sectionTitle: { marginTop: 20, fontSize: 20, fontWeight: "bold" },

  productsGrid: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },

  productCard: {
    width: "47%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    marginRight: "6%",
    position: "relative",
  },

  productName: { marginTop: 10, fontWeight: "bold" },
  productCategory: { color: "#777", fontSize: 12, marginBottom: 8 },

  productStats: { flexDirection: "row", justifyContent: "space-between" },
  statItem: { flexDirection: "row", alignItems: "center" },
  statText: { marginLeft: 4 },

  price: { marginTop: 10, fontWeight: "600" },

  editBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#4CAF50",
    padding: 6,
    borderRadius: 8,
  },
});
