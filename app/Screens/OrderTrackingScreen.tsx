import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons, FontAwesome5, MaterialIcons } from "@expo/vector-icons";

export default function OrderTrackingScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Order Tracking</Text>
          <Text style={styles.orderId}>Order : #FCLN0001</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color="#ff8f00" />
            <Text style={styles.backTxt}>Back</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="print" size={20} color="#1976d2" />
            <Text style={styles.actionTxt}>Print</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shareBtn}>
            <Ionicons name="share-social" size={20} color="#7b1fa2" />
            <Text style={styles.shareTxt}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* TIMELINE */}
      <Text style={styles.sectionTitle}>Tracking Status</Text>

      <View style={styles.timeline}>
        {/* ITEM 1 */}
        <View style={[styles.item, styles.completed]}>
          <View style={[styles.marker, { borderColor: "#4caf50", backgroundColor: "#4caf50" }]} />
          <View style={styles.itemContent}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Order Placed</Text>
              <Text style={styles.date}>2025-11-25 10:30</Text>
            </View>
            <Text style={styles.subtitle}>Order placed from customer</Text>
            <Text style={styles.desc}>
              Customer placed the order. Payment confirmed via Mobile Money.
            </Text>
          </View>
        </View>

        {/* ITEM 2 */}
        <View style={[styles.item, styles.completed]}>
          <View style={[styles.marker, { borderColor: "#4caf50", backgroundColor: "#4caf50" }]} />
          <View style={styles.itemContent}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Processing</Text>
              <Text style={styles.date}>2025-11-25 14:00</Text>
            </View>
            <Text style={styles.subtitle}>Products are being prepared</Text>
            <Text style={styles.desc}>Order verified and products collected from farm.</Text>
          </View>
        </View>

        {/* ITEM 3 */}
        <View style={[styles.item, styles.completed]}>
          <View style={[styles.marker, { borderColor: "#4caf50", backgroundColor: "#4caf50" }]} />
          <View style={styles.itemContent}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Shipped</Text>
              <Text style={styles.date}>2025-11-26 09:00</Text>
            </View>
            <Text style={styles.subtitle}>Order handed to delivery agency</Text>
            <Text style={styles.desc}>
              Package sent to Express Delivery CIV. Tracking number TRK789456123.
            </Text>
          </View>
        </View>

        {/* ITEM 4 */}
        <View style={[styles.item, styles.active]}>
          <View style={[styles.marker, { borderColor: "#2196f3", backgroundColor: "#2196f3" }]} />
          <View style={styles.itemContent}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemTitle}>Out for Delivery</Text>
              <Text style={styles.date}>2025-11-27 08:00</Text>
            </View>
            <Text style={styles.subtitle}>Package is out for delivery</Text>
            <Text style={styles.desc}>Courier on the way to customer’s location.</Text>
          </View>
        </View>
      </View>

      {/* ORDER SUMMARY */}
      <Text style={styles.sectionTitle}>Order Summary</Text>

      <View style={styles.summaryBox}>
        <View style={styles.row}>
          <Text>Subtotal</Text>
          <Text>€50</Text>
        </View>
        <View style={styles.row}>
          <Text>Delivery</Text>
          <Text>€5</Text>
        </View>
        <View style={styles.rowTotal}>
          <Text>Total</Text>
          <Text>€55</Text>
        </View>
      </View>

      {/* DELIVERY PROGRESS */}
      <Text style={styles.sectionTitle}>Delivery Progress</Text>

      <View style={styles.progressBox}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "75%" }]} />
        </View>
        <Text style={styles.percent}>75%</Text>
      </View>

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa", padding: 20 },

  header: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 4,
  },
  headerTitle: { fontSize: 26, fontWeight: "700", color: "#2c3e50" },
  orderId: {
    backgroundColor: "#e8f5e9",
    color: "#4caf50",
    padding: 8,
    marginTop: 5,
    borderRadius: 20,
    fontWeight: "600",
  },

  actions: { marginTop: 15, flexDirection: "row", gap: 10 },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff8e1",
    padding: 10,
    borderRadius: 10,
  },
  backTxt: { color: "#ff8f00", marginLeft: 6 },

  actionBtn: {
    flexDirection: "row",
    backgroundColor: "#e3f2fd",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  actionTxt: { color: "#1976d2", marginLeft: 6 },

  shareBtn: {
    flexDirection: "row",
    backgroundColor: "#f3e5f5",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  shareTxt: { color: "#7b1fa2", marginLeft: 6 },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2c3e50",
    marginVertical: 15,
  },

  timeline: { marginBottom: 20 },
  item: {
    backgroundColor: "#f8f9fa",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderLeftWidth: 4,
  },
  completed: { borderLeftColor: "#4caf50" },
  active: { borderLeftColor: "#2196f3", backgroundColor: "#e3f2fd" },

  marker: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 3,
    position: "absolute",
    left: -12,
  },

  itemContent: { paddingLeft: 15 },
  itemHeader: { flexDirection: "row", justifyContent: "space-between" },
  itemTitle: { fontSize: 16, fontWeight: "700", color: "#2c3e50" },
  date: {
    backgroundColor: "#e8f5e9",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    color: "#4caf50",
    fontSize: 13,
  },

  subtitle: { fontStyle: "italic", color: "#666", marginTop: 4 },
  desc: { marginTop: 8, color: "#555" },

  summaryBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  rowTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    marginTop: 10,
    fontWeight: "700",
  },

  progressBox: { marginTop: 10, alignItems: "center" },
  progressBar: {
    width: "100%",
    height: 10,
    backgroundColor: "#c8e6c9",
    borderRadius: 5,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#4caf50" },
  percent: { fontSize: 18, fontWeight: "700", color: "#4caf50", marginTop: 10 },
});
