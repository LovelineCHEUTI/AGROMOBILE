import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { FontAwesome, FontAwesome5, MaterialIcons } from "@expo/vector-icons";

export default function MarketplaceScreen() {
  const [search, setSearch] = useState("");

  const categories = [
    { id: 1, name: "Vegetables", icon: "carrot", count: "24 products" },
    { id: 2, name: "Fruits", icon: "apple-alt", count: "18 products" },
    { id: 3, name: "Cereals", icon: "seedling", count: "12 products" },
    { id: 4, name: "Dairy", icon: "cheese", count: "8 products" },
    { id: 5, name: "Meat & Poultry", icon: "drumstick-bite", count: "6 products" },
    { id: 6, name: "Spices & Herbs", icon: "mortar-pestle", count: "10 products" },
  ];

  const popular = [
    "tomatoes",
    "mango",
    "lettuce",
    "bananas",
    "rice",
    "carrots",
    "organic",
    "fresh",
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <FontAwesome5 name="leaf" size={24} color="#fff" />
          <Text style={styles.title}> TERRABIA</Text>
        </View>

        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.loginBtn}>
            <FontAwesome name="sign-in" size={18} color="#fff" />
            <Text style={styles.loginText}> Login</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.joinBtn}>
            <FontAwesome name="user-plus" size={18} color="#2e7d32" />
            <Text style={styles.joinText}> Join as Farmer</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Fresh Products from Local Farmers</Text>
        <Text style={styles.heroText}>Search products, farmers, locations...</Text>

        <View style={styles.searchBox}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search for tomatoes, rice, mango..."
            style={styles.searchInput}
          />
          <TouchableOpacity style={styles.searchBtn}>
            <FontAwesome name="search" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Popular Search */}
      <Text style={styles.sectionTitle}>Popular Searches</Text>
      <View style={styles.tagsContainer}>
        {popular.map((item, index) => (
          <TouchableOpacity key={index} style={styles.tag}>
            <Text style={styles.tagText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Categories</Text>

      <View style={styles.grid}>
        {categories.map((cat) => (
          <TouchableOpacity key={cat.id} style={styles.categoryCard}>
            <FontAwesome5 name={cat.icon} size={32} color="#2e7d32" />
            <Text style={styles.categoryName}>{cat.name}</Text>
            <Text style={styles.categoryCount}>{cat.count}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Products Placeholder */}
      <Text style={styles.sectionTitle}>Available Products</Text>

      <Text style={{ textAlign: "center", marginVertical: 20, opacity: 0.6 }}>
        Products will load here...
      </Text>

      {/* Farmers Placeholder */}
      <Text style={styles.sectionTitle}>Featured Farmers</Text>

      <Text style={{ textAlign: "center", marginBottom: 30, opacity: 0.6 }}>
        Farmers will load here...
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f6f6",
  },

  header: {
    backgroundColor: "#2e7d32",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  headerButtons: {
    flexDirection: "row",
  },

  loginBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 8,
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
  },

  joinBtn: {
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 5,
    marginLeft: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  loginText: { color: "#fff", fontWeight: "500" },
  joinText: { color: "#2e7d32", fontWeight: "500" },

  hero: {
    padding: 20,
    backgroundColor: "#e8f5e9",
    marginBottom: 10,
  },

  heroTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2e7d32",
  },

  heroText: {
    opacity: 0.6,
    marginBottom: 10,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
  },

  searchInput: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 5,
  },

  searchBtn: {
    backgroundColor: "#2e7d32",
    padding: 12,
    borderRadius: 5,
    marginLeft: 10,
  },

  sectionTitle: {
    fontWeight: "bold",
    fontSize: 20,
    marginTop: 15,
    marginLeft: 20,
    color: "#2e7d32",
  },

  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    marginVertical: 10,
  },

  tag: {
    backgroundColor: "#c8e6c9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    margin: 5,
  },

  tagText: {
    color: "#2e7d32",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 20,
  },

  categoryCard: {
    width: "47%",
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    alignItems: "center",
    elevation: 2,
  },

  categoryName: {
    marginTop: 10,
    fontWeight: "bold",
    color: "#2e7d32",
  },

  categoryCount: {
    marginTop: 5,
    opacity: 0.6,
  },
});
