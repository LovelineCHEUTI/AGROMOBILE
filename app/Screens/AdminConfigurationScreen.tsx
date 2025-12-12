import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Switch,
  Alert,
} from 'react-native';

// ============================================
// ADMIN CONFIGURATION PAGE
// ============================================
export default function AdminConfiguration() {
  // General Settings
  const [platformName, setPlatformName] = useState('TerraBia AgroDelivery');
  const [defaultLanguage, setDefaultLanguage] = useState('English');
  const [timeZone, setTimeZone] = useState('UTC+1 (West Africa Time)');
  const [dateFormat, setDateFormat] = useState('DD/MM/YYYY');

  // Delivery Settings
  const [deliveryRadius, setDeliveryRadius] = useState('50');
  const [baseFee, setBaseFee] = useState('1000');
  const [pricePerKm, setPricePerKm] = useState('50');
  const [weightLimit, setWeightLimit] = useState('100');
  const [expressDelivery, setExpressDelivery] = useState(true);
  const [expressMultiplier, setExpressMultiplier] = useState('1.5');
  const [deliveryWindows, setDeliveryWindows] = useState(
    'Morning: 8:00 - 12:00\nAfternoon: 13:00 - 17:00\nEvening: 18:00 - 21:00'
  );

  // Notification Settings
  const [notifyOrderStatus, setNotifyOrderStatus] = useState(true);
  const [notifyDeliveryAssign, setNotifyDeliveryAssign] = useState(true);
  const [notifyPayment, setNotifyPayment] = useState(true);
  const [notificationMethod, setNotificationMethod] = useState('email');

  // Security Settings
  const [emailVerification, setEmailVerification] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [passwordPolicy, setPasswordPolicy] = useState('Standard (8+ characters)');

  // Maintenance Settings
  const [dataRetention, setDataRetention] = useState('24');
  const [inactiveUserMonths, setInactiveUserMonths] = useState('12');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [maintenanceMessage, setMaintenanceMessage] = useState(
    "The platform is currently undergoing scheduled maintenance. We'll be back online shortly. Thank you for your patience."
  );

  const saveConfiguration = () => {
    Alert.alert(
      'Success',
      'Configuration saved successfully!',
      [{ text: 'OK' }]
    );
  };

  const resetToDefaults = () => {
    Alert.alert(
      'Reset to Defaults',
      'Are you sure you want to reset all settings to default values? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            // Reset all values
            setPlatformName('TerraBia AgroDelivery');
            setDeliveryRadius('50');
            setBaseFee('1000');
            setPricePerKm('50');
            setWeightLimit('100');
            setExpressDelivery(true);
            setExpressMultiplier('1.5');
            setEmailVerification(true);
            setTwoFactorAuth(false);
            setSessionTimeout('30');
            setDataRetention('24');
            setInactiveUserMonths('12');
            setMaintenanceMode(false);
            Alert.alert('Success', 'Settings reset to defaults');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>⚙️ System Configuration</Text>
          <Text style={styles.headerSubtitle}>
            Manage platform settings and configurations
          </Text>
        </View>

        <View style={styles.configContainer}>
          <Text style={styles.configTitle}>Platform Configuration</Text>

          {/* General Settings */}
          <View style={styles.configSection}>
            <Text style={styles.sectionTitle}>🌐 General Settings</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Platform Name</Text>
              <TextInput
                style={styles.input}
                value={platformName}
                onChangeText={setPlatformName}
                placeholder="Enter platform name"
              />
              <Text style={styles.description}>
                The name displayed across the platform
              </Text>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Default Language</Text>
              <TouchableOpacity style={styles.pickerButton}>
                <Text style={styles.pickerText}>{defaultLanguage}</Text>
                <Text style={styles.pickerArrow}>▼</Text>
              </TouchableOpacity>
              <Text style={styles.description}>
                Default language for new users
              </Text>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Time Zone</Text>
              <TouchableOpacity style={styles.pickerButton}>
                <Text style={styles.pickerText}>{timeZone}</Text>
                <Text style={styles.pickerArrow}>▼</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Date Format</Text>
              <TouchableOpacity style={styles.pickerButton}>
                <Text style={styles.pickerText}>{dateFormat}</Text>
                <Text style={styles.pickerArrow}>▼</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Delivery Settings */}
          <View style={styles.configSection}>
            <Text style={styles.sectionTitle}>🚚 Delivery Configuration</Text>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Delivery Radius & Pricing</Text>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Default Delivery Radius (km)</Text>
                <TextInput
                  style={styles.input}
                  value={deliveryRadius}
                  onChangeText={setDeliveryRadius}
                  keyboardType="numeric"
                  placeholder="50"
                />
                <Text style={styles.description}>
                  Maximum delivery distance from pickup point
                </Text>
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Base Delivery Fee (FCFA)</Text>
                <TextInput
                  style={styles.input}
                  value={baseFee}
                  onChangeText={setBaseFee}
                  keyboardType="numeric"
                  placeholder="1000"
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Price Per Kilometer (FCFA/km)</Text>
                <TextInput
                  style={styles.input}
                  value={pricePerKm}
                  onChangeText={setPricePerKm}
                  keyboardType="numeric"
                  placeholder="50"
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Weight Limit (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={weightLimit}
                  onChangeText={setWeightLimit}
                  keyboardType="numeric"
                  placeholder="100"
                />
              </View>
            </View>

            <View style={[styles.card, styles.cardSpacing]}>
              <Text style={styles.cardTitle}>Delivery Time Settings</Text>

              <View style={styles.toggleRow}>
                <View style={styles.toggleInfo}>
                  <Text style={styles.label}>Enable Express Delivery</Text>
                  <Text style={styles.description}>
                    Allow users to choose express/same-day delivery
                  </Text>
                </View>
                <Switch
                  value={expressDelivery}
                  onValueChange={setExpressDelivery}
                  trackColor={{ false: '#E0E0E0', true: '#1976D2' }}
                  thumbColor="#fff"
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Express Delivery Fee Multiplier</Text>
                <TextInput
                  style={styles.input}
                  value={expressMultiplier}
                  onChangeText={setExpressMultiplier}
                  keyboardType="decimal-pad"
                  placeholder="1.5"
                />
                <Text style={styles.description}>
                  Express delivery price multiplier (e.g., 1.5x = 50% extra)
                </Text>
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Delivery Time Windows</Text>
                <TextInput
                  style={styles.textArea}
                  value={deliveryWindows}
                  onChangeText={setDeliveryWindows}
                  multiline
                  numberOfLines={4}
                  placeholder="Enter delivery time slots..."
                />
                <Text style={styles.description}>
                  Define available delivery time slots (one per line)
                </Text>
              </View>
            </View>
          </View>

          {/* Notification Settings */}
          <View style={styles.configSection}>
            <Text style={styles.sectionTitle}>🔔 Notification Settings</Text>

            <View style={styles.notificationItem}>
              <View style={styles.notificationInfo}>
                <Text style={styles.notificationTitle}>Order Status Updates</Text>
                <Text style={styles.description}>
                  Notify users when order status changes
                </Text>
              </View>
              <Switch
                value={notifyOrderStatus}
                onValueChange={setNotifyOrderStatus}
                trackColor={{ false: '#E0E0E0', true: '#1976D2' }}
                thumbColor="#fff"
              />
            </View>

            <View style={styles.notificationItem}>
              <View style={styles.notificationInfo}>
                <Text style={styles.notificationTitle}>Delivery Assignment</Text>
                <Text style={styles.description}>
                  Notify delivery agencies when assigned new orders
                </Text>
              </View>
              <Switch
                value={notifyDeliveryAssign}
                onValueChange={setNotifyDeliveryAssign}
                trackColor={{ false: '#E0E0E0', true: '#1976D2' }}
                thumbColor="#fff"
              />
            </View>

            <View style={styles.notificationItem}>
              <View style={styles.notificationInfo}>
                <Text style={styles.notificationTitle}>Payment Confirmations</Text>
                <Text style={styles.description}>
                  Send payment confirmation notifications
                </Text>
              </View>
              <Switch
                value={notifyPayment}
                onValueChange={setNotifyPayment}
                trackColor={{ false: '#E0E0E0', true: '#1976D2' }}
                thumbColor="#fff"
              />
            </View>

            <View style={[styles.card, styles.cardSpacing]}>
              <Text style={styles.cardTitle}>Notification Methods</Text>

              <TouchableOpacity
                style={styles.radioOption}
                onPress={() => setNotificationMethod('email')}
              >
                <View
                  style={[
                    styles.radioCircle,
                    notificationMethod === 'email' && styles.radioSelected,
                  ]}
                >
                  {notificationMethod === 'email' && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text style={styles.radioLabel}>Email Notifications Only</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.radioOption}
                onPress={() => setNotificationMethod('sms')}
              >
                <View
                  style={[
                    styles.radioCircle,
                    notificationMethod === 'sms' && styles.radioSelected,
                  ]}
                >
                  {notificationMethod === 'sms' && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text style={styles.radioLabel}>SMS Notifications Only</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.radioOption}
                onPress={() => setNotificationMethod('both')}
              >
                <View
                  style={[
                    styles.radioCircle,
                    notificationMethod === 'both' && styles.radioSelected,
                  ]}
                >
                  {notificationMethod === 'both' && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text style={styles.radioLabel}>Both Email and SMS</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.radioOption}
                onPress={() => setNotificationMethod('push')}
              >
                <View
                  style={[
                    styles.radioCircle,
                    notificationMethod === 'push' && styles.radioSelected,
                  ]}
                >
                  {notificationMethod === 'push' && (
                    <View style={styles.radioDot} />
                  )}
                </View>
                <Text style={styles.radioLabel}>
                  Push Notifications (Mobile App)
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Security Settings */}
          <View style={styles.configSection}>
            <Text style={styles.sectionTitle}>🔒 Security & Authentication</Text>

            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={styles.label}>Require Email Verification</Text>
                <Text style={styles.description}>
                  New users must verify email before using platform
                </Text>
              </View>
              <Switch
                value={emailVerification}
                onValueChange={setEmailVerification}
                trackColor={{ false: '#E0E0E0', true: '#1976D2' }}
                thumbColor="#fff"
              />
            </View>

            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={styles.label}>Two-Factor Authentication</Text>
                <Text style={styles.description}>
                  Require 2FA for admin accounts
                </Text>
              </View>
              <Switch
                value={twoFactorAuth}
                onValueChange={setTwoFactorAuth}
                trackColor={{ false: '#E0E0E0', true: '#1976D2' }}
                thumbColor="#fff"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Session Timeout (minutes)</Text>
              <TextInput
                style={styles.input}
                value={sessionTimeout}
                onChangeText={setSessionTimeout}
                keyboardType="numeric"
                placeholder="30"
              />
              <Text style={styles.description}>
                Automatic logout after inactivity
              </Text>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Password Policy</Text>
              <TouchableOpacity style={styles.pickerButton}>
                <Text style={styles.pickerText}>{passwordPolicy}</Text>
                <Text style={styles.pickerArrow}>▼</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* System Maintenance */}
          <View style={styles.configSection}>
            <Text style={styles.sectionTitle}>🔧 System Maintenance</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Data Retention (months)</Text>
              <TextInput
                style={styles.input}
                value={dataRetention}
                onChangeText={setDataRetention}
                keyboardType="numeric"
                placeholder="24"
              />
              <Text style={styles.description}>
                Keep order history for X months
              </Text>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Auto-Delete Inactive Users (months)</Text>
              <TextInput
                style={styles.input}
                value={inactiveUserMonths}
                onChangeText={setInactiveUserMonths}
                keyboardType="numeric"
                placeholder="12"
              />
              <Text style={styles.description}>
                Delete users inactive for X months
              </Text>
            </View>

            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={styles.label}>Enable Maintenance Mode</Text>
                <Text style={styles.description}>
                  When enabled, only admins can access the platform
                </Text>
              </View>
              <Switch
                value={maintenanceMode}
                onValueChange={setMaintenanceMode}
                trackColor={{ false: '#E0E0E0', true: '#D32F2F' }}
                thumbColor="#fff"
              />
            </View>

            {maintenanceMode && (
              <View style={styles.formGroup}>
                <Text style={styles.label}>Maintenance Message</Text>
                <TextInput
                  style={styles.textArea}
                  value={maintenanceMessage}
                  onChangeText={setMaintenanceMessage}
                  multiline
                  numberOfLines={3}
                  placeholder="Platform will be back online shortly..."
                />
              </View>
            )}
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.btnReset} onPress={resetToDefaults}>
              <Text style={styles.btnResetText}>🔄 Reset to Defaults</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSave} onPress={saveConfiguration}>
              <Text style={styles.btnSaveText}>💾 Save All Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ============================================
// STYLES
// ============================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  // Header
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
  },

  // Config Container
  configContainer: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  configTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#E0E0E0',
  },

  // Config Section
  configSection: {
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 16,
  },

  // Form Elements
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2C3E50',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#2C3E50',
  },
  textArea: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#2C3E50',
    minHeight: 80,
    textAlignVertical: 'top',
  },
  description: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 4,
    lineHeight: 18,
  },

  // Picker Button
  pickerButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerText: {
    fontSize: 14,
    color: '#2C3E50',
  },
  pickerArrow: {
    fontSize: 12,
    color: '#7F8C8D',
  },

  // Toggle Row
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 8,
  },
  toggleInfo: {
    flex: 1,
    marginRight: 16,
  },

  // Card
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardSpacing: {
    marginTop: 16,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 16,
  },

  // Notification Item
  notificationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  notificationInfo: {
    flex: 1,
    marginRight: 16,
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },

  // Radio Options
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: '#1976D2',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1976D2',
  },
  radioLabel: {
    fontSize: 14,
    color: '#2C3E50',
  },

  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  btnReset: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnResetText: {
    color: '#2C3E50',
    fontSize: 15,
    fontWeight: '600',
  },
  btnSave: {
    flex: 1,
    backgroundColor: '#1976D2',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnSaveText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});