import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const CommunityDashboardScreen = ({ navigation }) => {
  const communityStats = {
    totalMembers: 1250,
    activeToday: 342,
    supportGroups: 12,
    successStories: 89,
  };

  const featuredEvents = [
    {
      id: 1,
      title: 'Monthly Support Group Meetup',
      date: 'Sat, Jan 20 • 2:00 PM',
      location: 'Virtual Meeting',
      attendees: 45,
      type: 'virtual',
    },
    {
      id: 2,
      title: 'Sickle Cell Awareness Walk',
      date: 'Sun, Jan 28 • 9:00 AM',
      location: 'Central Park',
      attendees: 120,
      type: 'in-person',
    },
    {
      id: 3,
      title: 'Parent Workshop: School Advocacy',
      date: 'Wed, Jan 24 • 7:00 PM',
      location: 'Community Center',
      attendees: 35,
      type: 'hybrid',
    },
  ];

  const recentResources = [
    {
      id: 1,
      title: 'Pain Management Guide',
      type: 'guide',
      downloads: 245,
      icon: 'document-text',
    },
    {
      id: 2,
      title: 'Nutrition Tips',
      type: 'article',
      reads: 189,
      icon: 'nutrition',
    },
    {
      id: 3,
      title: 'School Accommodation Template',
      type: 'template',
      downloads: 156,
      icon: 'school',
    },
  ];

  const topSupporters = [
    { id: 1, name: 'Dr. Sarah Miller', role: 'Pediatric Hematologist', contributions: 42 },
    { id: 2, name: 'Hope Foundation', role: 'Non-profit Organization', contributions: 28 },
    { id: 3, name: 'Local Community Center', role: 'Community Partner', contributions: 19 },
  ];

  const quickActions = [
    { icon: 'heart', label: 'Donate', color: Colors.error },
    { icon: 'people', label: 'Volunteer', color: Colors.success },
    { icon: 'megaphone', label: 'Advocate', color: Colors.warning },
    { icon: 'share-social', label: 'Share', color: Colors.primary },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.communityAccent, '#80CBC4']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Community Hub</Text>
            <Text style={styles.headerSubtitle}>Supporting families together</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications" size={24} color={Colors.surface} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Community Stats */}
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{communityStats.totalMembers}+</Text>
          <Text style={styles.statLabel}>Total Members</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{communityStats.activeToday}</Text>
          <Text style={styles.statLabel}>Active Today</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{communityStats.supportGroups}</Text>
          <Text style={styles.statLabel}>Support Groups</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{communityStats.successStories}</Text>
          <Text style={styles.statLabel}>Success Stories</Text>
        </Card>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>How You Can Help</Text>
      <View style={styles.quickActions}>
        {quickActions.map((action, index) => (
          <TouchableOpacity key={index} style={styles.actionButton}>
            <LinearGradient
              colors={[action.color, action.color + '80']}
              style={styles.actionGradient}
            >
              <Ionicons name={action.icon} size={24} color={Colors.surface} />
              <Text style={styles.actionLabel}>{action.label}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Featured Events */}
      <Text style={styles.sectionTitle}>Upcoming Events</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {featuredEvents.map((event) => (
          <Card key={event.id} style={styles.eventCard}>
            <View style={styles.eventHeader}>
              <View style={[
                styles.eventType,
                { backgroundColor: event.type === 'virtual' ? Colors.primary + '20' : 
                  event.type === 'in-person' ? Colors.success + '20' : Colors.warning + '20' }
              ]}>
                <Text style={[
                  styles.eventTypeText,
                  { color: event.type === 'virtual' ? Colors.primary : 
                    event.type === 'in-person' ? Colors.success : Colors.warning }
                ]}>
                  {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                </Text>
              </View>
              <Ionicons name="calendar" size={20} color={Colors.textSecondary} />
            </View>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <View style={styles.eventDetails}>
              <Ionicons name="time" size={16} color={Colors.textSecondary} />
              <Text style={styles.eventDetail}>{event.date}</Text>
            </View>
            <View style={styles.eventDetails}>
              <Ionicons name="location" size={16} color={Colors.textSecondary} />
              <Text style={styles.eventDetail}>{event.location}</Text>
            </View>
            <View style={styles.eventFooter}>
              <View style={styles.attendees}>
                <Ionicons name="people" size={16} color={Colors.textSecondary} />
                <Text style={styles.attendeeCount}>{event.attendees} attending</Text>
              </View>
              <TouchableOpacity style={styles.joinButton}>
                <Text style={styles.joinButtonText}>Join</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))}
      </ScrollView>

      {/* Recent Resources */}
      <Text style={styles.sectionTitle}>Helpful Resources</Text>
      {recentResources.map((resource) => (
        <Card key={resource.id} style={styles.resourceCard}>
          <View style={styles.resourceHeader}>
            <View style={styles.resourceIcon}>
              <Ionicons name={resource.icon} size={24} color={Colors.primary} />
            </View>
            <View style={styles.resourceInfo}>
              <Text style={styles.resourceTitle}>{resource.title}</Text>
              <Text style={styles.resourceType}>{resource.type.toUpperCase()}</Text>
            </View>
          </View>
          <View style={styles.resourceStats}>
            <Text style={styles.resourceStat}>
              {resource.downloads || resource.reads} {resource.type === 'article' ? 'reads' : 'downloads'}
            </Text>
            <TouchableOpacity style={styles.downloadButton}>
              <Ionicons name="download" size={20} color={Colors.primary} />
              <Text style={styles.downloadText}>Get</Text>
            </TouchableOpacity>
          </View>
        </Card>
      ))}

      {/* Top Supporters */}
      <Text style={styles.sectionTitle}>Community Champions</Text>
      <Card style={styles.supportersCard}>
        {topSupporters.map((supporter, index) => (
          <View key={supporter.id} style={styles.supporterItem}>
            <View style={styles.supporterRank}>
              <Text style={styles.rankText}>#{index + 1}</Text>
            </View>
            <View style={styles.supporterInfo}>
              <Text style={styles.supporterName}>{supporter.name}</Text>
              <Text style={styles.supporterRole}>{supporter.role}</Text>
            </View>
            <View style={styles.supporterContributions}>
              <Ionicons name="heart" size={16} color={Colors.error} />
              <Text style={styles.contributionCount}>{supporter.contributions}</Text>
            </View>
          </View>
        ))}
      </Card>

      {/* Community Stories */}
      <Text style={styles.sectionTitle}>Success Stories</Text>
      <Card gradient style={styles.storyCard}>
        <LinearGradient
          colors={[Colors.primary + '20', Colors.background]}
          style={styles.storyContent}
        >
          <Ionicons name="trophy" size={40} color={Colors.primary} />
          <Text style={styles.storyTitle}>Alex's Journey</Text>
          <Text style={styles.storyText}>
            "Thanks to this community, my son went from 5 hospital visits to just 1 this year!
            The support and tips from other parents made all the difference."
          </Text>
          <Text style={styles.storyAuthor}>- Sarah, Alex's Mom</Text>
        </LinearGradient>
      </Card>

      {/* Emergency Support */}
      <TouchableOpacity 
        style={styles.emergencySupport}
        onPress={() => navigation.navigate('EmergencyHelp')}
      >
        <LinearGradient
          colors={[Colors.error, '#FF5252']}
          style={styles.emergencyContent}
        >
          <Ionicons name="hand-left" size={32} color={Colors.surface} />
          <View style={styles.emergencyInfo}>
            <Text style={styles.emergencyTitle}>Need Immediate Help?</Text>
            <Text style={styles.emergencySubtitle}>24/7 emergency support available</Text>
          </View>
          <Ionicons name="arrow-forward" size={24} color={Colors.surface} />
        </LinearGradient>
      </TouchableOpacity>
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
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.surface,
    fontSize: 32,
  },
  headerSubtitle: {
    ...Typography.body,
    color: Colors.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  notificationButton: {
    padding: 8,
    backgroundColor: Colors.surface + '20',
    borderRadius: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    marginTop: -20,
  },
  statCard: {
    width: '47%',
    margin: 5,
    alignItems: 'center',
    padding: 20,
  },
  statValue: {
    ...Typography.h1,
    color: Colors.primaryDark,
    fontSize: 32,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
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
  actionLabel: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: '600',
    marginTop: 8,
  },
  eventCard: {
    width: 280,
    marginLeft: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  eventType: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  eventTypeText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  eventTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: 12,
  },
  eventDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventDetail: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginLeft: 8,
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  attendees: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendeeCount: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginLeft: 6,
  },
  joinButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: Colors.primary,
    borderRadius: 16,
  },
  joinButtonText: {
    ...Typography.caption,
    color: Colors.surface,
    fontWeight: '600',
  },
  resourceCard: {
    marginHorizontal: 20,
    marginBottom: 12,
  },
  resourceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  resourceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  resourceType: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  resourceStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resourceStat: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.primary + '10',
    borderRadius: 16,
  },
  downloadText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: 6,
  },
  supportersCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  supporterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  supporterRank: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  rankText: {
    ...Typography.h3,
    color: Colors.primary,
  },
  supporterInfo: {
    flex: 1,
  },
  supporterName: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 4,
  },
  supporterRole: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  supporterContributions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contributionCount: {
    ...Typography.body,
    color: Colors.error,
    fontWeight: '600',
    marginLeft: 6,
  },
  storyCard: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  storyContent: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  storyTitle: {
    ...Typography.h3,
    color: Colors.primaryDark,
    marginTop: 16,
    marginBottom: 12,
  },
  storyText: {
    ...Typography.body,
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 16,
  },
  storyAuthor: {
    ...Typography.body,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  emergencySupport: {
    marginHorizontal: 20,
    marginBottom: 30,
    borderRadius: 16,
    overflow: 'hidden',
    ...Shadows.medium,
  },
  emergencyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  emergencyInfo: {
    flex: 1,
    marginLeft: 16,
  },
  emergencyTitle: {
    ...Typography.h3,
    color: Colors.surface,
    marginBottom: 4,
  },
  emergencySubtitle: {
    ...Typography.body,
    color: Colors.surface,
    opacity: 0.9,
  },
});

export default CommunityDashboardScreen;