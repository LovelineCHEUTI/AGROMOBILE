import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

export default function AdminDashboard() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Welcome Banner */}
        <View style={styles.welcomeBanner}>
          <Text style={styles.welcomeTitle}>Welcome back, Admin!</Text>
          <Text style={styles.welcomeSubtitle}>
            Here's what's happening with your platform today.
          </Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>👥</Text>
            <Text style={styles.statTitle}>Total Users</Text>
            <Text style={styles.statValue}>2,847</Text>
            <Text style={styles.statChange}>↑ 12.5%</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🚚</Text>
            <Text style={styles.statTitle}>Active Deliveries</Text>
            <Text style={styles.statValue}>156</Text>
            <Text style={styles.statChange}>↑ 8.3%</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>💰</Text>
            <Text style={styles.statTitle}>Revenue Today</Text>
            <Text style={styles.statValue}>₣4.2M</Text>
            <Text style={styles.statChange}>↑ 15.2%</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📋</Text>
            <Text style={styles.statTitle}>Pending Tasks</Text>
            <Text style={styles.statValue}>12</Text>
            <Text style={[styles.statChange, styles.negative]}>↓ 3.4%</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>👤</Text>
              <Text style={styles.actionTitle}>Add New User</Text>
              <Text style={styles.actionDesc}>Create a new user account</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>🚚</Text>
              <Text style={styles.actionTitle}>Register Agency</Text>
              <Text style={styles.actionDesc}>Add new delivery agency</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>🔔</Text>
              <Text style={styles.actionTitle}>Send Notification</Text>
              <Text style={styles.actionDesc}>Send bulk notifications</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>⚙️</Text>
              <Text style={styles.actionTitle}>System Settings</Text>
              <Text style={styles.actionDesc}>Configure platform settings</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Recent Activities</Text>

          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>👥</Text>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>New Agency Registered</Text>
              <Text style={styles.activityDesc}>
                "Express Delivery CIV" was added to the platform
              </Text>
            </View>
            <Text style={styles.activityTime}>2 hours ago</Text>
          </View>

          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>🛒</Text>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>New Order Placed</Text>
              <Text style={styles.activityDesc}>Order #ORD-2024-0012 by John Doe</Text>
            </View>
            <Text style={styles.activityTime}>4 hours ago</Text>
          </View>

          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>🚚</Text>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Delivery Completed</Text>
              <Text style={styles.activityDesc}>
                Delivery #DEL-2024-0085 marked as completed
              </Text>
            </View>
            <Text style={styles.activityTime}>6 hours ago</Text>
          </View>

          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>💬</Text>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>New Message</Text>
              <Text style={styles.activityDesc}>New message from Marie Ngoro</Text>
            </View>
            <Text style={styles.activityTime}>Yesterday</Text>
          </View>

          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>📊</Text>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Report Generated</Text>
              <Text style={styles.activityDesc}>
                Weekly performance report generated
              </Text>
            </View>
            <Text style={styles.activityTime}>2 days ago</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  
  // Welcome Banner
  welcomeBanner: {
    backgroundColor: '#1976D2',
    margin: 16,
    padding: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 20,
  },
  
  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#fff',
    margin: 8,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 12,
    color: '#7F8C8D',
    marginBottom: 8,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  statChange: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
  },
  negative: {
    color: '#D32F2F',
  },
  
  // Section
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 16,
  },
  
  // Actions Grid
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 120,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 4,
  },
  actionDesc: {
    fontSize: 11,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  
  // Activity Items
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  activityDesc: {
    fontSize: 12,
    color: '#7F8C8D',
    lineHeight: 18,
  },
  activityTime: {
    fontSize: 11,
    color: '#BDC3C7',
    marginLeft: 8,
  },
});