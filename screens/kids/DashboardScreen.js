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
import { Card, ProgressCircle, Badge } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const KidDashboardScreen = ({ navigation }) => {
  // Dummy data
  const userData = {
    name: 'Alex',
    streak: 7,
    points: 450,
    mood: 'happy',
    recentAchievements: [
      { id: 1, name: 'Medication Star', icon: 'star', color: Colors.secondary },
      { id: 2, name: 'Hydration Hero', icon: 'water', color: Colors.primary },
    ],
    healthStats: {
      painLevel: 2,
      energy: 85,
      hydration: 90,
      medication: 100,
    },
    recentFriends: [
      { id: 1, name: 'Maya', avatar: '👧' },
      { id: 2, name: 'Jordan', avatar: '👦' },
      { id: 3, name: 'Taylor', avatar: '🧒' },
    ],
  };

  const quickActions = [
    { id: 1, title: 'Log Pain', icon: 'bandage', color: Colors.error, screen: 'Health' },
    { id: 2, title: 'Log Mood', icon: 'happy', color: Colors.success, screen: 'Health' },
    { id: 3, title: 'Medication', icon: 'medical', color: Colors.warning, screen: 'Health' },
    { id: 4, title: 'Hydration', icon: 'water', color: Colors.primary, screen: 'Health' },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={[Colors.primary, Colors.primaryLight]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.userName}>{userData.name}! 👋</Text>
            <Text style={styles.subtitle}>How are you feeling today?</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>👦</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Streak & Points */}
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Ionicons name="flame" size={24} color={Colors.secondary} />
            <Text style={styles.statValue}>{userData.streak} days</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="trophy" size={24} color={Colors.secondary} />
            <Text style={styles.statValue}>{userData.points}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="heart" size={24} color={Colors.error} />
            <Text style={styles.statValue}>{userData.healthStats.painLevel}/10</Text>
            <Text style={styles.statLabel}>Pain</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Emergency Button */}
      <TouchableOpacity
        style={styles.emergencyButton}
        onPress={() => navigation.navigate('EmergencyHelp')}
      >
        <LinearGradient
          colors={[Colors.error, '#FF5252']}
          style={styles.emergencyGradient}
        >
          <Ionicons name="alert-circle" size={28} color={Colors.surface} />
          <Text style={styles.emergencyText}>Emergency Help</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        {quickActions.map((action) => (
          <TouchableOpacity
            key={action.id}
            style={styles.actionButton}
            onPress={() => navigation.navigate(action.screen)}
          >
            <View style={[styles.actionIcon, { backgroundColor: action.color + '20' }]}>
              <Ionicons name={action.icon} size={24} color={action.color} />
            </View>
            <Text style={styles.actionText}>{action.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Health Overview */}
      <Card gradient style={styles.healthCard}>
        <Text style={styles.cardTitle}>Health Overview</Text>
        <View style={styles.healthStats}>
          {Object.entries(userData.healthStats).map(([key, value]) => (
            <View key={key} style={styles.healthStat}>
              <ProgressCircle progress={value}>
                <Text style={styles.progressText}>{value}%</Text>
              </ProgressCircle>
              <Text style={styles.healthStatLabel}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Recent Achievements */}
      <Text style={styles.sectionTitle}>Recent Achievements</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.achievementsRow}
      >
        {userData.recentAchievements.map((achievement) => (
          <Card key={achievement.id} style={styles.achievementCard}>
            <Badge icon={achievement.icon} color={achievement.color} />
            <Text style={styles.achievementName}>{achievement.name}</Text>
          </Card>
        ))}
      </ScrollView>

      {/* Friends Online */}
      <Text style={styles.sectionTitle}>Friends Online</Text>
      <Card style={styles.friendsCard}>
        <View style={styles.friendsList}>
          {userData.recentFriends.map((friend) => (
            <View key={friend.id} style={styles.friendItem}>
              <View style={styles.friendAvatar}>
                <Text style={styles.friendAvatarText}>{friend.avatar}</Text>
                <View style={styles.onlineIndicator} />
              </View>
              <Text style={styles.friendName}>{friend.name}</Text>
            </View>
          ))}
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
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    ...Typography.body,
    color: Colors.surface,
    opacity: 0.9,
  },
  userName: {
    ...Typography.h1,
    color: Colors.surface,
    fontSize: 28,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.surface,
    opacity: 0.8,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.surface + '40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 30,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    ...Typography.h2,
    color: Colors.surface,
    marginTop: 4,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.surface,
    opacity: 0.8,
  },
  emergencyButton: {
    marginHorizontal: 20,
    marginTop: -25,
    marginBottom: 20,
    borderRadius: 20,
    ...Shadows.large,
  },
  emergencyGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 20,
  },
  emergencyText: {
    ...Typography.h3,
    color: Colors.surface,
    marginLeft: 12,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    ...Shadows.small,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionText: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  healthCard: {
    marginHorizontal: 20,
    marginVertical: 16,
  },
  cardTitle: {
    ...Typography.h3,
    color: Colors.surface,
    marginBottom: 20,
  },
  healthStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  healthStat: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressText: {
    ...Typography.caption,
    color: Colors.surface,
    fontWeight: '600',
  },
  healthStatLabel: {
    ...Typography.caption,
    color: Colors.surface,
    marginTop: 8,
    opacity: 0.9,
  },
  achievementsRow: {
    paddingLeft: 20,
    paddingRight: 10,
  },
  achievementCard: {
    marginRight: 12,
    alignItems: 'center',
    padding: 16,
    minWidth: 120,
  },
  achievementName: {
    ...Typography.caption,
    color: Colors.text,
    marginTop: 8,
    textAlign: 'center',
  },
  friendsCard: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  friendsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  friendItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 12,
  },
  friendAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  friendAvatarText: {
    fontSize: 24,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  friendName: {
    ...Typography.caption,
    color: Colors.text,
  },
});

export default KidDashboardScreen;
