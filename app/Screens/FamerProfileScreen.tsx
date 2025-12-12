import React, { useState } from "react";
import { 
  View, Text, StyleSheet, Image, TouchableOpacity, TextInput, ScrollView 
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function ProfileScreen() {
  const [editing, setEditing] = useState(false);
  const [avatar, setAvatar] = useState(null);

  const [profile, setProfile] = useState({
    name: "Made Ngono",
    bio: "Farmer specialized in organic vegetables and fruits.",
    location: "Douala, Bonaberi",
    email: "made.ngono@example.com",
    phone: "+237 6xx xxx xxx",
  });

  // 📸 Pick Image
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* HEADER */}
      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.subtitle}>Manage your personal information</Text>

      {/* PROFILE CARD */}
      <View style={styles.profileCard}>
        <TouchableOpacity onPress={pickImage}>
          <Image
            source={
              avatar
                ? { uri: avatar }
                : require("../../assets/images/user.png")
            }
            style={styles.avatar}
          />
        </TouchableOpacity>

        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.role}>Farmer</Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>4.8</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>15</Text>
            <Text style={styles.statLabel}>Products</Text>
          </View>
        </View>
      </View>

      {/* DETAILS */}
      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>Personal Information</Text>

        <TextInput
          style={[styles.input, editing && styles.inputEditable]}
          editable={editing}
          value={profile.name}
          onChangeText={(text) => setProfile({ ...profile, name: text })}
          placeholder="Full name"
        />

        <TextInput
          style={[styles.input, editing && styles.inputEditable]}
          editable={editing}
          value={profile.email}
          onChangeText={(text) => setProfile({ ...profile, email: text })}
          placeholder="Email"
        />

        <TextInput
          style={[styles.input, editing && styles.inputEditable]}
          editable={editing}
          value={profile.phone}
          onChangeText={(text) => setProfile({ ...profile, phone: text })}
          placeholder="Phone"
        />

        <TextInput
          style={[styles.textarea, editing && styles.inputEditable]}
          editable={editing}
          multiline
          value={profile.bio}
          onChangeText={(text) => setProfile({ ...profile, bio: text })}
        />
      </View>

      {/* ACTION BUTTONS */}
      <View style={styles.actions}>
        {!editing ? (
          <TouchableOpacity
            onPress={() => setEditing(true)}
            style={[styles.btn, styles.btnEdit]}
          >
            <Text style={styles.btnText}>Edit Profile</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              onPress={() => setEditing(false)}
              style={[styles.btn, styles.btnSave]}
            >
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setEditing(false)}
              style={[styles.btn, styles.btnCancel]}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f0f2f5",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 5,
  },
  subtitle: {
    color: "#666",
    marginBottom: 20,
  },

  profileCard: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
    elevation: 4,
  },

  avatar: {
    width: 130,
    height: 130,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: "#4caf50",
    marginBottom: 15,
  },

  name: {
    fontSize: 26,
    fontWeight: "700",
  },
  role: {
    backgroundColor: "#e8f5e9",
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 20,
    color: "#4caf50",
    marginVertical: 8,
  },

  statsRow: {
    flexDirection: "row",
    marginTop: 15,
    width: "100%",
    justifyContent: "space-around",
  },
  statBox: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#4caf50",
  },
  statLabel: {
    color: "#666",
    fontSize: 12,
  },

  detailsCard: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 4,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 15,
  },

  input: {
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    color: "#555",
  },
  inputEditable: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#4caf50",
  },

  textarea: {
    height: 100,
    textAlignVertical: "top",
  },

  actions: {
    marginBottom: 40,
  },
  btn: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  btnEdit: { backgroundColor: "#4caf50" },
  btnSave: { backgroundColor: "#2196f3" },
  btnCancel: { backgroundColor: "#ccc" },

  btnText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
