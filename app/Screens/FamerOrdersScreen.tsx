import React from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from "react-native";
import { FontAwesome, FontAwesome5, MaterialIcons } from "@expo/vector-icons";

export default function OrdersScreen() {
  return (
    <View style={styles.container}>
      
      {/* SIDEBAR (version mobile simplifiée) */}
      <View style={styles.sidebar}>
        <View style={styles.sidebarHeader}>
          <FontAwesome name="leaf" size={26} color="#4caf50" />
          <Text style={styles.sidebarTitle}>TerraBia</Text>
        </View>

        <View style={styles.userBox}>
          <FontAwesome name="user-circle" size={45} color="#2c3e50" />
          <View>
            <Text style={styles.userName}>Jean Dupont</Text>
            <Text style={styles.userRole}>Farmer</Text>
            <Text style={styles.userLocation}>
              <FontAwesome name="map-marker" size={12} /> Abidjan, Cocody
            </Text>
          </View>
        </View>

        <View style={styles.menu}>
          <TouchableOpacity style={styles.menuItem}>
            <FontAwesome name="tachometer" size={18} color="#444" />
            <Text style={styles.menuText}>Dashboard</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <FontAwesome5 name="store" size={18} color="#444" />
            <Text style={styles.menuText}>Marketplace</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <FontAwesome5 name="seedling" size={18} color="#444" />
            <Text style={styles.menuText}>My Products</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, styles.activeMenu]}>
            <FontAwesome name="shopping-cart" size={18} color="white" />
            <Text style={[styles.menuText, styles.activeMenuText]}>Orders</Text>
          </TouchableOpacity>

        </View>

        <TouchableOpacity style={styles.logout}>
          <FontAwesome name="sign-out" size={18} color="#d63031" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* MAIN CONTENT */}
      <ScrollView style={styles.main}>
        
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>My Orders</Text>
            <Text style={styles.subtitle}>Manage and track all your customer orders</Text>
          </View>

          <View style={styles.searchBox}>
            <FontAwesome name="search" size={16} color="#6c757d" style={styles.searchIcon} />
            <TextInput style={styles.searchInput} placeholder="Search orders..." />
          </View>
        </View>

        {/* SUMMARY CARDS */}
        <View style={styles.summaryGrid}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>24</Text>
            <Text style={styles.summaryLabel}>Total Orders</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>18 500</Text>
            <Text style={styles.summaryLabel}>Avg Order Value</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>85%</Text>
            <Text style={styles.summaryLabel}>Completion Rate</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>5</Text>
            <Text style={styles.summaryLabel}>Pending Orders</Text>
          </View>
        </View>

        {/* FILTERS */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
          {["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map((f, i) => (
            <TouchableOpacity key={i} style={[styles.filterBtn, i === 0 && styles.activeFilter]}>
              <Text style={[styles.filterText, i === 0 && styles.activeFilterText]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ORDER CARD 1 */}
        <View style={styles.orderCard}>
          <View style={[styles.statusBadge, { backgroundColor: "#d4edda" }]}>
            <Text style={styles.statusText}>Delivered</Text>
          </View>

          <View style={styles.orderHeader}>
            <Text style={styles.orderId}>Order #CM20001</Text>
            <Text style={styles.orderDate}>2025-11-26</Text>
          </View>

          <View style={styles.orderItems}>
            <Text style={styles.itemsCount}>
              <FontAwesome5 name="box" size={16} color="#4caf50" /> 2 items
            </Text>

            <View style={styles.itemRow}>
              <Text style={styles.itemName}>Fresh Tomatoes</Text>
              <Text style={styles.itemQty}>3 kg</Text>
              <Text style={styles.itemPrice}>4500 FCFA</Text>
            </View>

            <View style={styles.itemRow}>
              <Text style={styles.itemName}>Green Peppers</Text>
              <Text style={styles.itemQty}>2 kg</Text>
              <Text style={styles.itemPrice}>4000 FCFA</Text>
            </View>
          </View>

          {/* CUSTOMER */}
          <View style={styles.customer}>
            <View style={styles.customerIcon}>
              <FontAwesome name="user" size={20} color="#1976d2" />
            </View>
            <View>
              <Text style={styles.customerName}>Brendan Doumbia</Text>
              <Text style={styles.customerLocation}>Doukou, Bus 223</Text>
            </View>
          </View>

          {/* TOTAL */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalAmount}>8 500 FCFA</Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.viewBtn}>
              <FontAwesome name="eye" size={16} color="#1976d2" />
              <Text style={styles.viewText}>View</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.msgBtn}>
              <FontAwesome5 name="comment" size={16} color="#ef6c00" />
              <Text style={styles.msgText}>Message</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

/* ============ STYLES ============ */

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#f8f9fa" },

  /* SIDEBAR */
  sidebar: {
    width: 110,
    backgroundColor: "white",
    padding: 10,
    borderRightWidth: 1,
    borderColor: "#eee",
  },
  sidebarHeader: { flexDirection: "row", alignItems: "center", gap: 6 },
  sidebarTitle: { fontSize: 18, fontWeight: "700", color: "#2c3e50" },
  userBox: { marginTop: 20, gap: 5 },
  userName: { fontWeight: "600", fontSize: 14 },
  userRole: { color: "#6c757d", fontSize: 12 },
  userLocation: { fontSize: 11, color: "#6c757d" },

  menu: { marginTop: 20, gap: 15 },
  menuItem: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 6 },
  menuText: { fontSize: 13, color: "#444" },
  activeMenu: { backgroundColor: "#4caf50", padding: 8, borderRadius: 6 },
  activeMenuText: { color: "white" },

  logout: { marginTop: 40, flexDirection: "row", alignItems: "center", gap: 8 },
  logoutText: { color: "#d63031", fontWeight: "600" },

  /* MAIN */
  main: { flex: 1, padding: 20 },

  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 26, fontWeight: "700", color: "#2c3e50" },
  subtitle: { color: "#6c757d" },

  searchBox: {
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 30,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#dee2e6",
    width: 200,
    position: "relative",
  },
  searchIcon: { position: "absolute", left: 10, top: 10 },
  searchInput: { fontSize: 14 },

  summaryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 15, marginTop: 25 },
  summaryCard: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    width: "45%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  summaryNumber: { fontSize: 28, fontWeight: "700", color: "#4caf50" },
  summaryLabel: { color: "#6c757d" },

  filters: { marginTop: 20, flexDirection: "row", gap: 10 },
  filterBtn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
  },
  filterText: { color: "#495057" },
  activeFilter: { backgroundColor: "#4caf50", borderColor: "#4caf50" },
  activeFilterText: { color: "white" },

  orderCard: {
    backgroundColor: "white",
    marginTop: 25,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor: "#eee",
  },
  statusBadge: {
    position: "absolute",
    right: 20,
    top: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: { fontWeight: "700", fontSize: 12 },

  orderHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  orderId: { fontSize: 18, fontWeight: "700" },
  orderDate: { fontSize: 13, color: "#6c757d" },

  orderItems: { marginVertical: 10 },
  itemsCount: { color: "#6c757d", marginBottom: 10 },

  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingBottom: 4,
  },
  itemName: { fontWeight: "600" },
  itemQty: { color: "#6c757d" },
  itemPrice: { fontWeight: "700", color: "#4caf50" },

  customer: {
    flexDirection: "row",
    gap: 10,
    padding: 10,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
    marginTop: 10,
  },
  customerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e3f2fd",
    alignItems: "center",
    justifyContent: "center",
  },
  customerName: { fontSize: 16, fontWeight: "600" },
  customerLocation: { fontSize: 13, color: "#6c757d" },

  totalRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  totalLabel: { fontSize: 16, color: "#6c757d" },
  totalAmount: { fontSize: 22, fontWeight: "700", color: "#4caf50" },

  actions: { flexDirection: "row", gap: 10, marginTop: 15 },
  viewBtn: {
    flex: 1,
    backgroundColor: "#e3f2fd",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  viewText: { color: "#1976d2", fontWeight: "600" },
  msgBtn: {
    flex: 1,
    backgroundColor: "#fff3e0",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  msgText: { color: "#ef6c00", fontWeight: "600" },
});
