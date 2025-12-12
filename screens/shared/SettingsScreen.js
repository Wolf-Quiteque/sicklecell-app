import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const SettingsScreen = ({ navigation }) => {
  const [settings, setSettings] = useState({
    notifications: true,
    dailyReminders: true,
    emergencyAlerts: true,
    locationSharing: false,
    darkMode: false,
    dataBackup: true,
    parentalControls: true,
  });

  const accountInfo = {
    name: 'Alex Johnson',
    email: 'alex@example.com',
    role: 'Kid',
    memberSince: '2023-06-15',
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Log Out', 
          style: 'destructive',
          onPress: () => {
            // Handle logout
            navigation.navigate('Login');
          }
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            // Handle account deletion
          }
        },
      ]
    );
  };

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSettingItem = (icon, label, description, value, onToggle) => (
    <View style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <View style={styles.settingIcon}>
          <Ionicons name={icon} size={24} color={Colors.primary} />
        </View>
        <View style={styles.settingDetails}>
          <Text style={styles.settingLabel}>{label}</Text>
          <Text style={styles.settingDescription}>{description}</Text>
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: Colors.border, true: Colors.primary }}
        thumbColor={Colors.surface}
      />
    </View>
  );

  const renderLinkItem = (icon, label, onPress, color = Colors.text) => (
    <TouchableOpacity style={styles.linkItem} onPress={onPress}>
      <View style={styles.linkInfo}>
        <Ionicons name={icon} size={24} color={color} />
        <Text style={[styles.linkLabel, { color }]}>{label}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.primary, Colors.primaryLight]}
        style={styles.header}
      >
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.surface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </LinearGradient>

      {/* Profile Card */}
      <Card style={styles.profileCard}>
        <View style={styles.profileHeader}>
          <View style={styles.profileAvatar}>
            <Text style={styles.avatarText}>👦</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{accountInfo.name}</Text>
            <Text style={styles.profileEmail}>{accountInfo.email}</Text>
            <View style={styles.profileBadge}>
              <Text style={styles.profileBadgeText}>{accountInfo.role}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.profileStats}>
          <View style={styles.profileStat}>
            <Text style={styles.statValue}>7</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.profileStat}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Badges</Text>
          </View>
          <View style={styles.profileStat}>
            <Text style={styles.statValue}>45</Text>
            <Text style={styles.statLabel}>Friends</Text>
          </View>
        </View>
      </Card>

      {/* Account Settings */}
      <Text style={styles.sectionTitle}>Account Settings</Text>
      <Card style={styles.settingsCard}>
        {renderLinkItem('person-circle', 'Edit Profile', () => {})}
        {renderLinkItem('lock-closed', 'Privacy & Security', () => {})}
        {renderLinkItem('notifications', 'Notification Preferences', () => {})}
        {renderLinkItem('people', 'Connected Accounts', () => {})}
      </Card>

      {/* App Settings */}
      <Text style={styles.sectionTitle}>App Settings</Text>
      <Card style={styles.settingsCard}>
        {renderSettingItem(
          'notifications',
          'Push Notifications',
          'Receive app notifications',
          settings.notifications,
          () => toggleSetting('notifications')
        )}
        {renderSettingItem(
          'alarm',
          'Daily Reminders',
          'Medication and health check reminders',
          settings.dailyReminders,
          () => toggleSetting('dailyReminders')
        )}
        {renderSettingItem(
          'alert-circle',
          'Emergency Alerts',
          'Notify emergency contacts when needed',
          settings.emergencyAlerts,
          () => toggleSetting('emergencyAlerts')
        )}
        {renderSettingItem(
          'location',
          'Location Sharing',
          'Share location with emergency contacts',
          settings.locationSharing,
          () => toggleSetting('locationSharing')
        )}
        {renderSettingItem(
          'moon',
          'Dark Mode',
          'Use dark theme throughout the app',
          settings.darkMode,
          () => toggleSetting('darkMode')
        )}
      </Card>

      {/* Parental Controls */}
      <Text style={styles.sectionTitle}>Parental Controls</Text>
      <Card style={styles.settingsCard}>
        <View style={styles.parentalHeader}>
          <Ionicons name="shield-checkmark" size={24} color={Colors.parentAccent} />
          <Text style={styles.parentalTitle}>Parental Supervision Active</Text>
        </View>
        <Text style={styles.parentalDescription}>
          Your parent can monitor your activity and set limits. Contact them to make changes.
        </Text>
        {renderLinkItem('chatbubble', 'Message Parent', () => {}, Colors.parentAccent)}
        {renderLinkItem('time', 'Screen Time Limits', () => {}, Colors.parentAccent)}
        {renderLinkItem('people', 'Friend Requests', () => {}, Colors.parentAccent)}
      </Card>

      {/* Data & Privacy */}
      <Text style={styles.sectionTitle}>Data & Privacy</Text>
      <Card style={styles.settingsCard}>
        {renderLinkItem('cloud', 'Data Backup', () => {})}
        {renderLinkItem('download', 'Export Data', () => {})}
        {renderLinkItem('trash', 'Clear Cache', () => {})}
        {renderLinkItem('document-text', 'Privacy Policy', () => {})}
        {renderLinkItem('document-text', 'Terms of Service', () => {})}
      </Card>

      {/* Support */}
      <Text style={styles.sectionTitle}>Support</Text>
      <Card style={styles.settingsCard}>
        {renderLinkItem('help-circle', 'Help Center', () => {})}
        {renderLinkItem('chatbubble', 'Contact Support', () => {})}
        {renderLinkItem('bug', 'Report a Bug', () => {})}
        {renderLinkItem('heart', 'Send Feedback', () => {})}
      </Card>

      {/* App Info */}
      <Card style={styles.infoCard}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>App Version</Text>
          <Text style={styles.infoValue}>2.0.1</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Last Updated</Text>
          <Text style={styles.infoValue}>2024-01-15</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Member Since</Text>
          <Text style={styles.infoValue}>{accountInfo.memberSince}</Text>
        </View>
      </Card>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.logoutButton]}
          onPress={handleLogout}
        >
          <Ionicons name="log-out" size={20} color={Colors.error} />
          <Text style={styles.logoutButtonText}>Log Out</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.deleteButton]}
          onPress={handleDeleteAccount}
        >
          <Ionicons name="trash" size={20} color={Colors.textSecondary} />
          <Text style={styles.deleteButtonText}>Delete Account</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Sickle Kids Connect v2.0</Text>
        <Text style={styles.footerSubtext}>Building a community of support and hope</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.surface,
    fontSize: 28,
    marginLeft: 20,
  },
  profileCard: {
    marginHorizontal: 20,
    marginTop: -20,
    marginBottom: 20,
    ...Shadows.medium,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 36,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    ...Typography.h2,
    color: Colors.text,
    marginBottom: 4,
  },
  profileEmail: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  profileBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.kidAccent + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  profileBadgeText: {
    ...Typography.caption,
    color: Colors.kidAccent,
    fontWeight: '600',
  },
  editButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.primary + '10',
    borderRadius: 16,
  },
  editButtonText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  profileStat: {
    alignItems: 'center',
  },
  statValue: {
    ...Typography.h3,
    color: Colors.primaryDark,
    marginBottom: 4,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 16,
  },
  settingsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingDetails: {
    flex: 1,
  },
  settingLabel: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  settingDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  linkItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  linkInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkLabel: {
    ...Typography.body,
    marginLeft: 16,
  },
  parentalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  parentalTitle: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginLeft: 12,
  },
  parentalDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  infoCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  infoValue: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  actionButtons: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  logoutButton: {
    backgroundColor: Colors.error + '10',
    borderWidth: 1,
    borderColor: Colors.error,
  },
  logoutButtonText: {
    ...Typography.body,
    color: Colors.error,
    fontWeight: '600',
    marginLeft: 12,
  },
  deleteButton: {
    backgroundColor: Colors.border,
  },
  deleteButtonText: {
    ...Typography.body,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginLeft: 12,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  footerText: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  footerSubtext: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
});

export default SettingsScreen;