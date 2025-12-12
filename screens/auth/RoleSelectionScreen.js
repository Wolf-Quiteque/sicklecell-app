import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const RoleSelectionScreen = ({ navigation }) => {
  const roles = [
    {
      id: 'kid',
      title: 'I\'m a Kid',
      description: 'Join other kids, track health, earn badges, and make friends',
      icon: 'happy',
      color: Colors.kidAccent,
      gradient: [Colors.kidAccent, '#81D4FA'],
      features: ['Gamified health tracking', 'Safe chat with friends', 'Achievement badges', 'Daily streaks'],
    },
    {
      id: 'parent',
      title: 'I\'m a Parent',
      description: 'Monitor your child\'s health, connect with other parents, get support',
      icon: 'people',
      color: Colors.parentAccent,
      gradient: [Colors.parentAccent, '#9FA8DA'],
      features: ['Child health monitoring', 'Parent community', 'Emergency alerts', 'Progress tracking'],
    },
    {
      id: 'supporter',
      title: 'I\'m a Supporter',
      description: 'Help support kids and families in the sickle cell community',
      icon: 'heart',
      color: Colors.communityAccent,
      gradient: [Colors.communityAccent, '#80CBC4'],
      features: ['Volunteer opportunities', 'Resource sharing', 'Community events', 'Support groups'],
    },
  ];

  const handleRoleSelect = (roleId) => {
    // In real app, this would save the role and proceed
    if (roleId === 'kid') {
      navigation.navigate('KidMain');
    } else if (roleId === 'parent') {
      navigation.navigate('ParentMain');
    } else {
      navigation.navigate('CommunityDashboard');
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.primary, Colors.primaryLight]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Choose Your Role</Text>
        <Text style={styles.headerSubtitle}>
          Select how you'll experience the community
        </Text>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {roles.map((role) => (
          <TouchableOpacity
            key={role.id}
            style={styles.roleCard}
            onPress={() => handleRoleSelect(role.id)}
          >
            <LinearGradient
              colors={role.gradient}
              style={styles.roleGradient}
            >
              <View style={styles.roleHeader}>
                <View style={styles.roleIconContainer}>
                  <Ionicons name={role.icon} size={32} color={Colors.surface} />
                </View>
                <View style={styles.roleInfo}>
                  <Text style={styles.roleTitle}>{role.title}</Text>
                  <Text style={styles.roleDescription}>{role.description}</Text>
                </View>
              </View>

              <View style={styles.featuresContainer}>
                {role.features.map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <Ionicons name="checkmark-circle" size={16} color={Colors.surface} />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                style={styles.selectButton}
                onPress={() => handleRoleSelect(role.id)}
              >
                <Text style={styles.selectButtonText}>Select This Role</Text>
                <Ionicons name="arrow-forward" size={16} color={Colors.surface} />
              </TouchableOpacity>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        <View style={styles.noteContainer}>
          <Ionicons name="information-circle" size={20} color={Colors.primary} />
          <Text style={styles.noteText}>
            You can switch roles later in settings. All roles work together to build our supportive community.
          </Text>
        </View>
      </ScrollView>
    </View>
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
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.surface,
    fontSize: 32,
    marginBottom: 8,
  },
  headerSubtitle: {
    ...Typography.body,
    color: Colors.surface,
    opacity: 0.9,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  roleCard: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    ...Shadows.large,
  },
  roleGradient: {
    padding: 24,
  },
  roleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  roleIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.surface + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  roleInfo: {
    flex: 1,
  },
  roleTitle: {
    ...Typography.h2,
    color: Colors.surface,
    marginBottom: 4,
  },
  roleDescription: {
    ...Typography.body,
    color: Colors.surface,
    opacity: 0.9,
  },
  featuresContainer: {
    marginBottom: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    ...Typography.caption,
    color: Colors.surface,
    marginLeft: 8,
    flex: 1,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface + '20',
    paddingVertical: 12,
    borderRadius: 25,
  },
  selectButtonText: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: '600',
    marginRight: 8,
  },
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary + '10',
    padding: 16,
    borderRadius: 16,
    marginTop: 24,
    marginBottom: 40,
  },
  noteText: {
    ...Typography.caption,
    color: Colors.text,
    marginLeft: 12,
    flex: 1,
    lineHeight: 18,
  },
});

export default RoleSelectionScreen;
