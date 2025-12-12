import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { Card } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const { width } = Dimensions.get('window');

const ProfileScreen = ({ navigation }) => {
  const userData = {
    name: 'Alex Johnson',
    age: 10,
    bio: 'Sickle cell warrior 🦸‍♂️ | Love video games and drawing 🎮🎨 | Making new friends every day!',
    location: 'New York, USA',
    joinDate: 'June 2023',
    streak: 7,
    points: 1275,
    level: 12,
    friends: 45,
  };

  const stats = {
    painFreeDays: 18,
    medicationAdherence: 98,
    hydrationAvg: 92,
    hospitalVisits: 2,
  };

  const achievements = [
    { id: 1, name: 'Medication Master', icon: 'medical', color: Colors.warning },
    { id: 2, name: 'Hydration Hero', icon: 'water', color: Colors.primary },
    { id: 3, name: 'Pain Warrior', icon: 'bandage', color: Colors.error },
    { id: 4, name: 'Community Helper', icon: 'heart', color: Colors.success },
  ];

  const recentActivity = [
    { id: 1, action: 'Logged daily health check', time: '2 hours ago', points: 10 },
    { id: 2, action: 'Earned "Medication Master" badge', time: '1 day ago', points: 100 },
    { id: 3, action: 'Helped a friend in community', time: '2 days ago', points: 25 },
    { id: 4, action: 'Completed 7-day streak', time: '3 days ago', points: 50 },
  ];

  const healthChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      data: [3, 2, 4, 2, 1, 2],
    }],
  };

  const chartConfig = {
    backgroundColor: Colors.surface,
    backgroundGradientFrom: Colors.surface,
    backgroundGradientTo: Colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <LinearGradient
        colors={[Colors.primary, Colors.primaryLight]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.surface} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.editProfileButton}>
            <Ionicons name="create" size={20} color={Colors.surface} />
          </TouchableOpacity>
        </View>

        <View style={styles.profileInfo}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>👦</Text>
            </View>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>{userData.level}</Text>
            </View>
          </View>
          
          <Text style={styles.userName}>{userData.name}</Text>
          <Text style={styles.userAge}>{userData.age} years old</Text>
          
          <View style={styles.statsOverview}>
            <View style={styles.statItem}>
              <Ionicons name="flame" size={20} color={Colors.secondary} />
              <Text style={styles.statNumber}>{userData.streak}</Text>
              <Text style={styles.statLabel}>Streak</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="star" size={20} color={Colors.secondary} />
              <Text style={styles.statNumber}>{userData.points}</Text>
              <Text style={styles.statLabel}>Points</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="people" size={20} color={Colors.secondary} />
              <Text style={styles.statNumber}>{userData.friends}</Text>
              <Text style={styles.statLabel}>Friends</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Bio Section */}
      <Card style={styles.bioCard}>
        <Text style={styles.bioText}>{userData.bio}</Text>
        <View style={styles.bioDetails}>
          <View style={styles.bioDetail}>
            <Ionicons name="location" size={16} color={Colors.textSecondary} />
            <Text style={styles.bioDetailText}>{userData.location}</Text>
          </View>
          <View style={styles.bioDetail}>
            <Ionicons name="calendar" size={16} color={Colors.textSecondary} />
            <Text style={styles.bioDetailText}>Member since {userData.joinDate}</Text>
          </View>
        </View>
      </Card>

      {/* Health Stats */}
      <Text style={styles.sectionTitle}>Health Statistics</Text>
      <Card style={styles.statsCard}>
        <LineChart
          data={healthChartData}
          width={width - 80}
          height={180}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
        <View style={styles.healthStatsGrid}>
          <View style={styles.healthStat}>
            <Text style={styles.healthStatValue}>{stats.painFreeDays} days</Text>
            <Text style={styles.healthStatLabel}>Pain Free</Text>
          </View>
          <View style={styles.healthStat}>
            <Text style={styles.healthStatValue}>{stats.medicationAdherence}%</Text>
            <Text style={styles.healthStatLabel}>Medication</Text>
          </View>
          <View style={styles.healthStat}>
            <Text style={styles.healthStatValue}>{stats.hydrationAvg}%</Text>
            <Text style={styles.healthStatLabel}>Hydration</Text>
          </View>
          <View style={styles.healthStat}>
            <Text style={styles.healthStatValue}>{stats.hospitalVisits}</Text>
            <Text style={styles.healthStatLabel}>Hospital Visits</Text>
          </View>
        </View>
      </Card>

      {/* Recent Achievements */}
      <Text style={styles.sectionTitle}>Recent Achievements</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {achievements.map((achievement) => (
          <Card key={achievement.id} style={styles.achievementCard}>
            <LinearGradient
              colors={[achievement.color, achievement.color + '80']}
              style={styles.achievementBadge}
            >
              <Ionicons name={achievement.icon} size={32} color={Colors.surface} />
            </LinearGradient>
            <Text style={styles.achievementName}>{achievement.name}</Text>
          </Card>
        ))}
      </ScrollView>

      {/* Recent Activity */}
      <Text style={styles.sectionTitle}>Recent Activity</Text>
      {recentActivity.map((activity) => (
        <Card key={activity.id} style={styles.activityCard}>
          <View style={styles.activityContent}>
            <View style={styles.activityIcon}>
              <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityText}>{activity.action}</Text>
              <Text style={styles.activityTime}>{activity.time}</Text>
            </View>
            <View style={styles.pointsBadge}>
              <Ionicons name="star" size={12} color={Colors.secondary} />
              <Text style={styles.pointsText}>+{activity.points}</Text>
            </View>
          </View>
        </Card>
      ))}

      {/* Health Goals */}
      <Text style={styles.sectionTitle}>Current Goals</Text>
      <Card style={styles.goalsCard}>
        <View style={styles.goalItem}>
          <View style={styles.goalInfo}>
            <Ionicons name="water" size={20} color={Colors.primary} />
            <View style={styles.goalDetails}>
              <Text style={styles.goalName}>Daily Hydration</Text>
              <Text style={styles.goalTarget}>Target: 2L daily</Text>
            </View>
          </View>
          <View style={styles.goalProgress}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '85%' }]} />
            </View>
            <Text style={styles.progressText}>85%</Text>
          </View>
        </View>

        <View style={styles.goalItem}>
          <View style={styles.goalInfo}>
            <Ionicons name="fitness" size={20} color={Colors.success} />
            <View style={styles.goalDetails}>
              <Text style={styles.goalName}>Daily Exercise</Text>
              <Text style={styles.goalTarget}>Target: 30 minutes</Text>
            </View>
          </View>
          <View style={styles.goalProgress}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '60%' }]} />
            </View>
            <Text style={styles.progressText}>60%</Text>
          </View>
        </View>

        <View style={styles.goalItem}>
          <View style={styles.goalInfo}>
            <Ionicons name="bed" size={20} color={Colors.parentAccent} />
            <View style={styles.goalDetails}>
              <Text style={styles.goalName}>Sleep Schedule</Text>
              <Text style={styles.goalTarget}>Target: 9 hours/night</Text>
            </View>
          </View>
          <View style={styles.goalProgress}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '75%' }]} />
            </View>
            <Text style={styles.progressText}>75%</Text>
          </View>
        </View>
      </Card>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={[styles.actionButton, styles.shareButton]}>
          <Ionicons name="share-social" size={20} color={Colors.primary} />
          <Text style={styles.shareButtonText}>Share Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.emergencyButton]}
          onPress={() => navigation.navigate('EmergencyHelp')}
        >
          <Ionicons name="alert-circle" size={20} color={Colors.surface} />
          <Text style={styles.emergencyButtonText}>Emergency Info</Text>
        </TouchableOpacity>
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
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  editProfileButton: {
    padding: 8,
    backgroundColor: Colors.surface + '20',
    borderRadius: 20,
  },
  profileInfo: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.surface + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 60,
  },
  levelBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.surface,
  },
  levelText: {
    ...Typography.caption,
    color: Colors.surface,
    fontWeight: 'bold',
  },
  userName: {
    ...Typography.h1,
    color: Colors.surface,
    fontSize: 32,
    marginBottom: 4,
  },
  userAge: {
    ...Typography.body,
    color: Colors.surface,
    opacity: 0.9,
    marginBottom: 20,
  },
  statsOverview: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
    marginHorizontal: 20,
  },
  statNumber: {
    ...Typography.h3,
    color: Colors.surface,
    marginTop: 4,
    marginBottom: 2,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.surface,
    opacity: 0.8,
  },
  bioCard: {
    marginHorizontal: 20,
    marginTop: -20,
    marginBottom: 20,
    ...Shadows.medium,
  },
  bioText: {
    ...Typography.body,
    color: Colors.text,
    lineHeight: 24,
    marginBottom: 16,
  },
  bioDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bioDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  bioDetailText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginLeft: 6,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 16,
  },
  statsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    alignItems: 'center',
    padding: 20,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  healthStatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  healthStat: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 16,
  },
  healthStatValue: {
    ...Typography.h3,
    color: Colors.primaryDark,
    marginBottom: 4,
  },
  healthStatLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  achievementCard: {
    marginLeft: 20,
    marginRight: 10,
    alignItems: 'center',
    padding: 16,
    minWidth: 120,
  },
  achievementBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    ...Shadows.small,
  },
  achievementName: {
    ...Typography.caption,
    color: Colors.text,
    textAlign: 'center',
  },
  activityCard: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  activityContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityIcon: {
    marginRight: 16,
  },
  activityInfo: {
    flex: 1,
  },
  activityText: {
    ...Typography.body,
    color: Colors.text,
    marginBottom: 2,
  },
  activityTime: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.secondary + '20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  pointsText: {
    ...Typography.caption,
    color: Colors.secondary,
    fontWeight: '600',
    marginLeft: 4,
  },
  goalsCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  goalItem: {
    marginBottom: 20,
  },
  goalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  goalDetails: {
    marginLeft: 12,
  },
  goalName: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 2,
  },
  goalTarget: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  goalProgress: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  progressText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    minWidth: 40,
  },
  actionButtons: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 30,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
  },
  shareButton: {
    backgroundColor: Colors.primary + '10',
    marginRight: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  shareButtonText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
  emergencyButton: {
    backgroundColor: Colors.error,
    marginLeft: 12,
  },
  emergencyButtonText: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default ProfileScreen;