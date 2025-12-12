import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


//  Imports des Écrans (Regroupement par Thème pour la Lisibilité)


// --- Écrans Généraux et de Connexion ---
import HomeScreen from "./app/Screens/HomeScreen";
import RoleScreen from "./app/Screens/RoleScreen";
import LoginScreen from "./app/Screens/LoginScreen";
import LoginAdminScreen from "./app/Screens/LoginAdminScreen"; 

// --- Écrans Administrateur ---
import AdminDashboardScreen from "./app/Screens/AdminDashboardScreen";
import AdminProfileScreen from "./app/Screens/AdminProfileScreen";
import AdminAddAgencyScreen from "./app/Screens/AdminAddAgencyScreen";
import AdminConfigurationScreen from "./app/Screens/AdminConfigurationScreen";
import AdminMessagesScreen from "./app/Screens/AdminMessageScreen";
import AdminNotificationsScreen from "./app/Screens/AdminNotificationScreen";
import RedigerAdminScreen from "./app/Screens/RedigerAdminScreen"; // Rediger

// --- Écrans Producteur/Fermier (Famer) ---
import FamerDashboardScreen from "./app/Screens/FamerDashboardScreen";
import FamerOrdersScreen from "./app/Screens/FamerOrdersScreen";
import FamerProfileScreen from "./app/Screens/FamerProfileScreen";
import RedigerFamerScreen from "./app/Screens/RedigerFamerScreen"; // Rediger

// --- Écrans Communs / Suivi ---
import MarketPlaceScreen from "./app/Screens/MarketPlaceScreen";
import OrderTrackingScreen from "./app/Screens/OrderTrackingScreen";

// --- Écrans Spécifiques ---
import RedigerCustomerScreen from "./app/Screens/RedigerCustomerScreen"; // Rediger
import RedigerDeliveryScreen from "./app/Screens/RedigerDeliveryScreen"; // Rediger


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        // L'écran initial sera généralement un écran d'accueil ou de rôle
        initialRouteName="Role" 
        screenOptions={{ headerShown: false }}
      >
        {/* --- Stacks d'Écrans Généraux --- */}
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Role" component={RoleScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="LoginAdmin" component={LoginAdminScreen} />
        <Stack.Screen name="MarketPlace" component={MarketPlaceScreen} />
        <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />


        {/* --- Stacks d'Écrans Administrateur --- */}
        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
        <Stack.Screen name="AdminProfile" component={AdminProfileScreen} />
        <Stack.Screen name="AdminAddAgency" component={AdminAddAgencyScreen} />
        <Stack.Screen name="AdminConfiguration" component={AdminConfigurationScreen} />
        <Stack.Screen name="AdminMessages" component={AdminMessagesScreen} />
        <Stack.Screen name="AdminNotifications" component={AdminNotificationsScreen} />
        <Stack.Screen name="RedigerAdmin" component={RedigerAdminScreen} />


        {/* --- Stacks d'Écrans Producteur/Fermier --- */}
        <Stack.Screen name="FamerDashboard" component={FamerDashboardScreen} />
        <Stack.Screen name="FamerOrders" component={FamerOrdersScreen} />
        <Stack.Screen name="FamerProfile" component={FamerProfileScreen} />
        <Stack.Screen name="RedigerFamer" component={RedigerFamerScreen} />


        {/* --- Stacks d'Écrans Rédacteurs (Rediger) --- */}
        <Stack.Screen name="RedigerCustomer" component={RedigerCustomerScreen} />
        <Stack.Screen name="RedigerDelivery" component={RedigerDeliveryScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}