import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge } from '../../components';
import { Colors, Typography, Shadows, Gradients } from '../../constants/Theme';

const AchievementsScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: 'apps' },
    { id: 'health', label: 'Health', icon: 'fitness' },
    { id: 'medication', label: 'Medication', icon: 'medical' },
    { id: 'hydration', label: 'Hydration', icon: 'water' },
    { id: 'streak', label: 'Streaks', icon: 'flame' },
    { id: 'community', label: 'Community', icon: 'people' },
  ];

  const achievements = {
    unlocked: [
      {
        id: 1,
        name: 'Medication Master',
        description: 'Taken medication on time for 30 days straight',
        icon: 'medical',
        color: Colors.warning,
        points: 100,
        date: 'Earned 2 days ago',
        rarity: 'rare',
      },
      {
        id: 2,
        name: 'Hydration Hero',
        description: 'Drank 2L of water daily for a week',
        icon: 'water',
        color: Colors.primary,
        points: 50,
        date: 'Earned yesterday',
        rarity: 'common',
      },
      {
        id: 3,
        name: 'Pain Warrior',
        description: 'Managed pain levels below 3 for a month',
        icon: 'bandage',
        color: Colors.error,
        points: 150,
        date: 'Earned 5 days ago',
        rarity: 'epic',
      },
      {
        id: 4,
        name: 'Community Helper',
        description: 'Helped 10 other kids in the community',
        icon: 'heart',
        color: Colors.success,
        points: 75,
        date: 'Earned last week',
        rarity: 'uncommon',
      },
    ],
    locked: [
      {
        id: 5,
        name: 'Streak Champion',
        description: 'Maintain a 100-day streak',
        icon: 'flame',
        color: Colors.secondary,
        points: 200,
        progress: 65,
        rarity: 'legendary',
      },
      {
        id: 6,
        name: 'Sleep Guardian',
        description: 'Get 8+ hours of sleep for 30 days',
        icon: 'moon',
        color: Colors.parentAccent,
        points: 100,
        progress: 40,
        rarity: 'rare',
      },
      {
        id: 7,
        name: 'Nutrition Expert',
        description: 'Follow healthy diet for 2 weeks',
        icon: 'nutrition',
        color: Colors.success,
        points: 80,
        progress: 20,
        rarity: 'uncommon',
      },
      {
        id: 8,
        name: 'Super Supporter',
        description: 'Send 50 encouraging messages',
        icon: 'chatbubble-heart',
        color: Colors.kidAccent,
        points: 120,
        progress: 10,
        rarity: 'epic',
      },
    ],
  };

  const stats = {
    totalPoints: 1275,
    unlockedCount: 12,
    totalCount: 25,
    currentStreak: 7,
    longestStreak: 21,
  };

  const getRarityColor = (rarity) => {
    switch(rarity) {
      case 'common': return Colors.textSecondary;
      case 'uncommon': return Colors.success;
      case 'rare': return Colors.primary;
      case 'epic': return Colors.parentAccent;
      case 'legendary': return Colors.secondary;
      default: return Colors.text;
    }
  };

  const getRarityLabel = (rarity) => {
    switch(rarity) {
      case 'common': return 'Common';
      case 'uncommon': return 'Uncommon';
      case 'rare': return 'Rare';
      case 'epic': return 'Epic';
      case 'legendary': return 'Legendary';
      default: return 'Common';
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Stats Overview */}
      <LinearGradient
        colors={Gradients.primary}
        style={styles.statsHeader}
      >
        <View style={styles.statsContent}>
          <View style={styles.mainStat}>
            <Text style={styles.pointsValue}>{stats.totalPoints}</Text>
            <Text style={styles.pointsLabel}>Total Points</Text>
          </View>
          <View style={styles.secondaryStats}>
            <View style={styles.secondaryStat}>
              <Text style={styles.secondaryValue}>{stats.unlockedCount}/{stats.totalCount}</Text>
              <Text style={styles.secondaryLabel}>Badges</Text>
            </View>
            <View style={styles.secondaryStat}>
              <Text style={styles.secondaryValue}>{stats.currentStreak} days</Text>
              <Text style={styles.secondaryLabel}>Current Streak</Text>
            </View>
            <View style={styles.secondaryStat}>
              <Text style={styles.secondaryValue}>{stats.longestStreak} days</Text>
              <Text style={styles.secondaryLabel}>Longest Streak</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
        contentContainerStyle={styles.categoryContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              selectedCategory === category.id && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Ionicons
              name={category.icon}
              size={18}
              color={selectedCategory === category.id ? Colors.primary : Colors.textSecondary}
            />
            <Text style={[
              styles.categoryLabel,
              selectedCategory === category.id && styles.categoryLabelActive,
            ]}>
              {category.label}
            </Text>
            {selectedCategory === category.id && <View style={styles.activeDot} />}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Unlocked Achievements */}
      <Text style={styles.sectionTitle}>Unlocked Achievements</Text>
      {achievements.unlocked.map((achievement) => (
        <Card key={achievement.id} style={styles.achievementCard}>
          <View style={styles.achievementHeader}>
            <View style={styles.achievementIcon}>
              <LinearGradient
                colors={[achievement.color, achievement.color + '80']}
                style={styles.badgeGradient}
              >
                <Ionicons name={achievement.icon} size={32} color={Colors.surface} />
              </LinearGradient>
            </View>
            <View style={styles.achievementInfo}>
              <View style={styles.achievementTitleRow}>
                <Text style={styles.achievementName}>{achievement.name}</Text>
                <View style={[
                  styles.rarityBadge,
                  {
                    backgroundColor: getRarityColor(achievement.rarity) + '12',
                    borderColor: getRarityColor(achievement.rarity) + '45',
                  }
                ]}>
                  <Text style={[styles.rarityText, { color: getRarityColor(achievement.rarity) }]}>
                    {getRarityLabel(achievement.rarity)}
                  </Text>
                </View>
              </View>
              <Text style={styles.achievementDescription}>{achievement.description}</Text>
              <View style={styles.achievementFooter}>
                <View style={styles.footerTopRow}>
                  <View style={styles.pointsContainer}>
                    <Ionicons name="star" size={16} color={Colors.secondary} />
                    <Text style={styles.pointsText}>{achievement.points} points</Text>
                  </View>
                </View>

                <View style={styles.footerBottomRow}>
                  <View style={styles.metaPill}>
                    <Ionicons name="time-outline" size={14} color={Colors.textSecondary} />
                    <Text style={styles.metaText}>{achievement.date}</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </Card>
      ))}

      {/* Locked Achievements */}
      <Text style={styles.sectionTitle}>Next Challenges</Text>
      {achievements.locked.map((achievement) => (
        <Card key={achievement.id} style={[styles.achievementCard, styles.lockedCard]}>
          <View style={styles.achievementHeader}>
            <View style={styles.achievementIcon}>
              <View style={[styles.badgeGradient, styles.lockedBadge]}>
                <Ionicons name={achievement.icon} size={32} color={Colors.textSecondary} />
                <View style={styles.lockOverlay}>
                  <Ionicons name="lock-closed" size={16} color={Colors.surface} />
                </View>
              </View>
            </View>
            <View style={styles.achievementInfo}>
              <View style={styles.achievementTitleRow}>
                <Text style={[styles.achievementName, styles.lockedText]}>{achievement.name}</Text>
                <View style={[
                  styles.rarityBadge,
                  {
                    backgroundColor: getRarityColor(achievement.rarity) + '12',
                    borderColor: getRarityColor(achievement.rarity) + '45',
                  }
                ]}>
                  <Text style={[styles.rarityText, { color: getRarityColor(achievement.rarity) }]}>
                    {getRarityLabel(achievement.rarity)}
                  </Text>
                </View>
              </View>
              <Text style={[styles.achievementDescription, styles.lockedText]}>
                {achievement.description}
              </Text>
              
              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <LinearGradient
                    colors={[achievement.color, achievement.color + '80']}
                    style={[styles.progressFill, { width: `${achievement.progress}%` }]}
                  />
                </View>
                <Text style={styles.progressText}>{achievement.progress}% complete</Text>
              </View>

              <View style={styles.achievementFooter}>
                <View style={styles.footerTopRow}>
                  <View style={styles.pointsContainer}>
                    <Ionicons name="star" size={16} color={Colors.textSecondary} />
                    <Text style={[styles.pointsText, styles.lockedText]}>
                      {achievement.points} points
                    </Text>
                  </View>
                </View>

                <View style={styles.footerBottomRow}>
                  <View style={styles.metaPill}>
                    <Ionicons name="time-outline" size={14} color={Colors.textSecondary} />
                    <Text style={styles.metaText}>Locked</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </Card>
      ))}

      {/* Achievement Tips */}
      <Card style={styles.tipsCard}>
        <View style={styles.tipsContent}>
          <Ionicons name="bulb" size={30} color={Colors.primary} />
          <Text style={styles.tipsTitle}>Quick Tip</Text>
          <Text style={styles.tipsText}>
            Keep your streak going! Log your health daily to unlock special badges.
            Every 7-day streak earns you bonus points!
          </Text>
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
  contentContainer: { paddingBottom: 28 },
  statsHeader: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  statsContent: {
    alignItems: 'center',
  },
  mainStat: {
    alignItems: 'center',
    marginBottom: 24,
  },
  pointsValue: {
    ...Typography.h1,
    color: Colors.surface,
    fontSize: 48,
  },
  pointsLabel: {
    ...Typography.h3,
    color: Colors.surface,
    opacity: 0.9,
  },
  secondaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  secondaryStat: {
    alignItems: 'center',
  },
  secondaryValue: {
    ...Typography.h3,
    color: Colors.surface,
    marginBottom: 4,
  },
  secondaryLabel: {
    ...Typography.caption,
    color: Colors.surface,
    opacity: 0.8,
  },
  categoryContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  categoryContent: {
    paddingRight: 10,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.surface,
    marginRight: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  categoryButtonActive: {
    backgroundColor: Colors.primary + '12',
    borderColor: Colors.primary + '60',
  },
  categoryLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginLeft: 8,
    fontWeight: '600',
  },
  categoryLabelActive: {
    color: Colors.primary,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginLeft: 8,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 16,
  },
  achievementCard: {
    marginHorizontal: 20,
    marginBottom: 16,
  },
  lockedCard: {
    opacity: 0.8,
  },
  achievementHeader: {
    flexDirection: 'row',
  },
  achievementIcon: {
    marginRight: 16,
  },
  badgeGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.small,
  },
  lockedBadge: {
    backgroundColor: Colors.border,
    position: 'relative',
  },
  lockOverlay: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: Colors.textSecondary,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  achievementName: {
    ...Typography.h3,
    color: Colors.text,
    flex: 1,
    marginRight: 12,
  },
  lockedText: {
    color: Colors.textSecondary,
  },
  rarityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  rarityText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  achievementDescription: {
    ...Typography.body,
    color: Colors.text,
    marginBottom: 16,
    lineHeight: 20,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'right',
  },
  achievementFooter: {
    marginTop: 2,
  },
  footerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerBottomRow: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pointsText: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginLeft: 6,
  },
  dateText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: Colors.border + '70',
  },
  metaText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginLeft: 6,
    fontWeight: '600',
  },
  tipsCard: {
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 30,
  },
  tipsContent: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: Colors.primary + '10',
    borderWidth: 1,
    borderColor: Colors.primary + '25',
  },
  tipsTitle: {
    ...Typography.h3,
    color: Colors.primaryDark,
    marginTop: 10,
    marginBottom: 6,
  },
  tipsText: {
    ...Typography.body,
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default AchievementsScreen;
