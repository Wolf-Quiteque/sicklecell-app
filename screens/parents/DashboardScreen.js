import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { Card } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const { width } = Dimensions.get('window');

const ParentDashboardScreen = ({ navigation }) => {
  const [isMonitoringActive, setIsMonitoringActive] = useState(true);
  
  // Dummy data
  const childData = {
    name: 'Alex',
    age: 10,
    lastCheckIn: '2 hours ago',
    currentStatus: 'Doing well',
    mood: 'happy',
    streak: 7,
  };

  const healthMetrics = [
    { label: 'Pain Level', value: 2, trend: 'down', color: Colors.error },
    { label: 'Energy', value: 85, trend: 'up', color: Colors.success },
    { label: 'Hydration', value: 90, trend: 'stable', color: Colors.primary },
    { label: 'Medication', value: 100, trend: 'stable', color: Colors.warning },
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'medication',
      title: 'Medication Reminder',
      time: '1 hour ago',
      read: false,
    },
    {
      id: 2,
      type: 'pain',
      title: 'Mild Pain Reported',
      time: '3 hours ago',
      read: true,
    },
    {
      id: 3,
      type: 'achievement',
      title: 'New Badge Earned!',
      time: '5 hours ago',
      read: true,
    },
  ];

  const quickStats = {
    weeklyPainAvg: 2.3,
    medicationAdherence: 98,
    waterIntake: 2.1,
    schoolAttendance: 85,
  };

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: [3, 2, 4, 2, 1, 2, 2],
    }],
  };

  const chartConfig = {
    backgroundColor: Colors.surface,
    backgroundGradientFrom: Colors.surface,
    backgroundGradientTo: Colors.surface,
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  };

  const renderAlertIcon = (type) => {
    switch(type) {
      case 'medication': return 'medical';
      case 'pain': return 'bandage';
      case 'achievement': return 'trophy';
      default: return 'notifications';
    }
  };

  const renderAlertColor = (type) => {
    switch(type) {
      case 'medication': return Colors.warning;
      case 'pain': return Colors.error;
      case 'achievement': return Colors.success;
      default: return Colors.primary;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.parentAccent, '#9FA8DA']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Parent Dashboard</Text>
            <Text style={styles.subtitle}>Monitoring your child's health</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <Ionicons name="settings" size={28} color={Colors.surface} />
          </TouchableOpacity>
        </View>

        {/* Child Status Card */}
        <Card style={styles.childStatusCard}>
          <View style={styles.childStatusHeader}>
            <View style={styles.childAvatar}>
              <Text style={styles.childAvatarText}>👦</Text>
            </View>
            <View style={styles.childInfo}>
              <Text style={styles.childName}>{childData.name}, {childData.age}</Text>
              <Text style={styles.childStatus}>{childData.currentStatus}</Text>
              <Text style={styles.lastCheckIn}>Last check-in: {childData.lastCheckIn}</Text>
            </View>
            <Ionicons 
              name={childData.mood === 'happy' ? 'happy' : 'sad'} 
              size={32} 
              color={childData.mood === 'happy' ? Colors.success : Colors.warning} 
            />
          </View>

          <View style={styles.healthMetrics}>
            {healthMetrics.map((metric, index) => (
              <View key={index} style={styles.metricItem}>
                <Text style={styles.metricLabel}>{metric.label}</Text>
                <View style={styles.metricValueContainer}>
                  <Text style={[styles.metricValue, { color: metric.color }]}>
                    {metric.value}{metric.label === 'Pain Level' ? '/10' : '%'}
                  </Text>
                  <Ionicons 
                    name={metric.trend === 'up' ? 'trending-up' : metric.trend === 'down' ? 'trending-down' : 'remove'} 
                    size={16} 
                    color={metric.color} 
                  />
                </View>
              </View>
            ))}
          </View>
        </Card>
      </LinearGradient>

      {/* Monitoring Toggle */}
      <View style={styles.monitoringToggle}>
        <View style={styles.toggleLabel}>
          <Ionicons name="eye" size={24} color={Colors.parentAccent} />
          <Text style={styles.toggleText}>Active Monitoring</Text>
        </View>
        <Switch
          value={isMonitoringActive}
          onValueChange={setIsMonitoringActive}
          trackColor={{ false: Colors.border, true: Colors.parentAccent }}
          thumbColor={Colors.surface}
        />
      </View>

      {/* Recent Alerts */}
      <Text style={styles.sectionTitle}>Recent Alerts</Text>
      {recentAlerts.map((alert) => (
        <Card key={alert.id} style={[styles.alertCard, !alert.read && styles.unreadAlert]}>
          <View style={styles.alertHeader}>
            <View style={[styles.alertIcon, { backgroundColor: renderAlertColor(alert.type) + '20' }]}>
              <Ionicons name={renderAlertIcon(alert.type)} size={20} color={renderAlertColor(alert.type)} />
            </View>
            <View style={styles.alertInfo}>
              <Text style={styles.alertTitle}>{alert.title}</Text>
              <Text style={styles.alertTime}>{alert.time}</Text>
            </View>
            {!alert.read && <View style={styles.unreadDot} />}
          </View>
        </Card>
      ))}

      {/* Quick Stats */}
      <Text style={styles.sectionTitle}>Weekly Overview</Text>
      <Card style={styles.statsCard}>
        <LineChart
          data={chartData}
          width={width - 80}
          height={200}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{quickStats.weeklyPainAvg}/10</Text>
            <Text style={styles.statLabel}>Avg. Pain</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{quickStats.medicationAdherence}%</Text>
            <Text style={styles.statLabel}>Medication</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{quickStats.waterIntake}L</Text>
            <Text style={styles.statLabel}>Water Intake</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{quickStats.schoolAttendance}%</Text>
            <Text style={styles.statLabel}>School</Text>
          </View>
        </View>
      </Card>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton}>
          <LinearGradient
            colors={[Colors.primary, Colors.primaryLight]}
            style={styles.actionGradient}
          >
            <Ionicons name="chatbubble" size={24} color={Colors.surface} />
            <Text style={styles.actionButtonText}>Message Alex</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('EmergencyHelp')}
        >
          <LinearGradient
            colors={[Colors.error, '#FF5252']}
            style={styles.actionGradient}
          >
            <Ionicons name="alert-circle" size={24} color={Colors.surface} />
            <Text style={styles.actionButtonText}>Emergency</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <LinearGradient
            colors={[Colors.success, '#66BB6A']}
            style={styles.actionGradient}
          >
            <Ionicons name="calendar" size={24} color={Colors.surface} />
            <Text style={styles.actionButtonText}>Appointments</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <LinearGradient
            colors={[Colors.warning, '#FFB74D']}
            style={styles.actionGradient}
          >
            <Ionicons name="document-text" size={24} color={Colors.surface} />
            <Text style={styles.actionButtonText}>Reports</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Community Updates */}
      <Text style={styles.sectionTitle}>Community Updates</Text>
      <Card>
        <View style={styles.communityUpdate}>
          <Ionicons name="people" size={24} color={Colors.parentAccent} />
          <View style={styles.updateInfo}>
            <Text style={styles.updateTitle}>Parent Support Group</Text>
            <Text style={styles.updateDesc}>Monthly meetup this Saturday at 2 PM</Text>
          </View>
          <TouchableOpacity style={styles.joinButton}>
            <Text style={styles.joinButtonText}>Join</Text>
          </TouchableOpacity>
        </View>
      </Card>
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
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    ...Typography.h1,
    color: Colors.surface,
    fontSize: 28,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.surface,
    opacity: 0.9,
  },
  childStatusCard: {
    marginTop: 10,
  },
  childStatusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  childAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.parentAccent + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  childAvatarText: {
    fontSize: 30,
  },
  childInfo: {
    flex: 1,
  },
  childName: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: 4,
  },
  childStatus: {
    ...Typography.body,
    color: Colors.success,
    fontWeight: '600',
    marginBottom: 2,
  },
  lastCheckIn: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  healthMetrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricItem: {
    width: '48%',
    marginBottom: 16,
  },
  metricLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  metricValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricValue: {
    ...Typography.h3,
    marginRight: 8,
  },
  monitoringToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: 20,
    marginTop: 20,
    padding: 16,
    borderRadius: 16,
    ...Shadows.small,
  },
  toggleLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleText: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginLeft: 12,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 16,
  },
  alertCard: {
    marginHorizontal: 20,
    marginBottom: 10,
    opacity: 0.8,
  },
  unreadAlert: {
    opacity: 1,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  alertInfo: {
    flex: 1,
  },
  alertTitle: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  alertTime: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  statsCard: {
    marginHorizontal: 20,
    alignItems: 'center',
    padding: 20,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 16,
  },
  statValue: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginBottom: 4,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  actionButton: {
    width: '48%',
    height: 100,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    ...Shadows.small,
  },
  actionGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: '600',
    marginTop: 8,
  },
  communityUpdate: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  updateInfo: {
    flex: 1,
    marginLeft: 16,
    marginRight: 16,
  },
  updateTitle: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  updateDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  joinButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.parentAccent + '20',
    borderRadius: 20,
  },
  joinButtonText: {
    ...Typography.caption,
    color: Colors.parentAccent,
    fontWeight: '600',
  },
});

export default ParentDashboardScreen;