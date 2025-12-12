import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const CommunityFeedScreen = ({ navigation }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [newPost, setNewPost] = useState('');

  const filters = [
    { id: 'all', label: 'All Posts' },
    { id: 'kids', label: 'Kids Only' },
    { id: 'parents', label: 'Parents Only' },
    { id: 'support', label: 'Support' },
    { id: 'achievements', label: 'Achievements' },
  ];

  const posts = [
    {
      id: 1,
      user: {
        name: 'Maya',
        role: 'kid',
        avatar: '👧',
        verified: true,
      },
      content: 'Just earned my 30-day medication streak badge! So proud of myself! 💪',
      timestamp: '2 hours ago',
      likes: 24,
      comments: 8,
      shares: 3,
      liked: true,
      type: 'achievement',
    },
    {
      id: 2,
      user: {
        name: 'Dr. Johnson',
        role: 'expert',
        avatar: '👨‍⚕️',
        verified: true,
      },
      content: 'Reminder: Staying hydrated is extra important during hot weather. Carry your water bottle everywhere! #HealthTip',
      timestamp: '5 hours ago',
      likes: 42,
      comments: 12,
      shares: 15,
      liked: false,
      type: 'support',
    },
    {
      id: 3,
      user: {
        name: 'Sarah (Alex\'s Mom)',
        role: 'parent',
        avatar: '👩',
        verified: true,
      },
      content: 'Looking for advice on managing pain during school hours. Any tips from other parents?',
      timestamp: '1 day ago',
      likes: 18,
      comments: 14,
      shares: 2,
      liked: true,
      type: 'support',
    },
    {
      id: 4,
      user: {
        name: 'Jordan',
        role: 'kid',
        avatar: '👦',
        verified: true,
      },
      content: 'Made a new friend in the hospital today! We played games and it made the time fly by. 😊',
      image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=300&fit=crop',
      timestamp: '2 days ago',
      likes: 56,
      comments: 23,
      shares: 7,
      liked: false,
      type: 'story',
    },
  ];

  const trendingTopics = [
    '#PainManagement',
    '#SchoolTips',
    '#SickleCellAwareness',
    '#HealthyHabits',
    '#CommunitySupport',
  ];

  const quickActions = [
    { icon: 'heart', label: 'Send Support', color: Colors.error },
    { icon: 'trophy', label: 'Share Achievement', color: Colors.secondary },
    { icon: 'help-circle', label: 'Ask Question', color: Colors.primary },
    { icon: 'people', label: 'Find Friends', color: Colors.success },
  ];

  const renderUserBadge = (role) => {
    switch(role) {
      case 'kid': return { color: Colors.kidAccent, label: 'Kid' };
      case 'parent': return { color: Colors.parentAccent, label: 'Parent' };
      case 'expert': return { color: Colors.warning, label: 'Expert' };
      default: return { color: Colors.textSecondary, label: 'Member' };
    }
  };

  const handleLike = (postId) => {
    // In real app, this would update the backend
    console.log('Liked post:', postId);
  };

  const handleComment = (postId) => {
    // Navigate to comments screen
    navigation.navigate('Comments', { postId });
  };

  const handleShare = (postId) => {
    // Handle share functionality
    console.log('Shared post:', postId);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.communityAccent, '#80CBC4']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>Community</Text>
            <Text style={styles.headerSubtitle}>Let's fight together. Let's thrive together.</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications" size={24} color={Colors.surface} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Create Post */}
      <Card style={styles.createPostCard}>
        <View style={styles.createPostHeader}>
          <View style={styles.userAvatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <TextInput
            style={styles.postInput}
            placeholder="What's on your mind?"
            placeholderTextColor={Colors.textSecondary}
            value={newPost}
            onChangeText={setNewPost}
            multiline
          />
        </View>
        <View style={styles.postActions}>
          <TouchableOpacity style={styles.postAction}>
            <Ionicons name="image" size={20} color={Colors.success} />
            <Text style={styles.postActionText}>Photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.postAction}>
            <Ionicons name="happy" size={20} color={Colors.secondary} />
            <Text style={styles.postActionText}>Feeling</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.postAction}>
            <Ionicons name="medical" size={20} color={Colors.warning} />
            <Text style={styles.postActionText}>Health Update</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.postButton, !newPost && styles.postButtonDisabled]}
            disabled={!newPost}
          >
            <Text style={styles.postButtonText}>Post</Text>
          </TouchableOpacity>
        </View>
      </Card>

      {/* Quick Actions */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.quickActionsContainer}
      >
        {quickActions.map((action, index) => (
          <TouchableOpacity key={index} style={styles.quickActionButton}>
            <LinearGradient
              colors={[action.color + '40', Colors.background]}
              style={styles.quickActionGradient}
            >
              <Ionicons name={action.icon} size={24} color={action.color} />
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Filters */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
      >
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.id}
            style={[
              styles.filterButton,
              activeFilter === filter.id && styles.filterButtonActive,
            ]}
            onPress={() => setActiveFilter(filter.id)}
          >
            <Text style={[
              styles.filterText,
              activeFilter === filter.id && styles.filterTextActive,
            ]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Trending Topics */}
      <Text style={styles.sectionTitle}>Trending Topics</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.topicsContainer}
      >
        {trendingTopics.map((topic, index) => (
          <TouchableOpacity key={index} style={styles.topicButton}>
            <LinearGradient
              colors={[Colors.primary + '20', Colors.primary + '05']}
              style={styles.topicGradient}
            >
              <Text style={styles.topicText}>{topic}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Posts Feed */}
      <Text style={styles.sectionTitle}>Recent Posts</Text>
      {posts.map((post) => {
        const badge = renderUserBadge(post.user.role);
        
        return (
          <Card key={post.id} style={styles.postCard}>
            {/* Post Header */}
            <View style={styles.postHeader}>
              <View style={styles.postUser}>
                <View style={styles.postAvatar}>
                  <Text style={styles.postAvatarText}>{post.user.avatar}</Text>
                </View>
                <View style={styles.postUserInfo}>
                  <View style={styles.postUserName}>
                    <Text style={styles.postUserNameText}>{post.user.name}</Text>
                    {post.user.verified && (
                      <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
                    )}
                  </View>
                  <View style={styles.postMeta}>
                    <View style={[styles.userBadge, { backgroundColor: badge.color + '20' }]}>
                      <Text style={[styles.userBadgeText, { color: badge.color }]}>
                        {badge.label}
                      </Text>
                    </View>
                    <Text style={styles.postTime}>{post.timestamp}</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity>
                <Ionicons name="ellipsis-horizontal" size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Post Content */}
            <Text style={styles.postContent}>{post.content}</Text>

            {/* Post Image */}
            {post.image && (
              <View style={styles.postImageContainer}>
                <Image
                  source={{ uri: post.image }}
                  style={styles.postImage}
                  resizeMode="cover"
                />
              </View>
            )}

            {/* Post Stats */}
            <View style={styles.postStats}>
              <View style={styles.postStat}>
                <Ionicons name="heart" size={16} color={Colors.error} />
                <Text style={styles.postStatText}>{post.likes}</Text>
              </View>
              <View style={styles.postStat}>
                <Ionicons name="chatbubble" size={16} color={Colors.primary} />
                <Text style={styles.postStatText}>{post.comments}</Text>
              </View>
              <View style={styles.postStat}>
                <Ionicons name="share-social" size={16} color={Colors.success} />
                <Text style={styles.postStatText}>{post.shares}</Text>
              </View>
            </View>

            {/* Post Actions */}
            <View style={styles.postActionButtons}>
              <TouchableOpacity 
                style={styles.postActionButton}
                onPress={() => handleLike(post.id)}
              >
                <Ionicons 
                  name={post.liked ? 'heart' : 'heart-outline'} 
                  size={20} 
                  color={post.liked ? Colors.error : Colors.textSecondary} 
                />
                <Text style={[
                  styles.postActionText,
                  post.liked && { color: Colors.error }
                ]}>
                  Like
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.postActionButton}
                onPress={() => handleComment(post.id)}
              >
                <Ionicons name="chatbubble-outline" size={20} color={Colors.textSecondary} />
                <Text style={styles.postActionText}>Comment</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.postActionButton}
                onPress={() => handleShare(post.id)}
              >
                <Ionicons name="share-outline" size={20} color={Colors.textSecondary} />
                <Text style={styles.postActionText}>Share</Text>
              </TouchableOpacity>
            </View>
          </Card>
        );
      })}

      {/* Community Guidelines */}
      <Card style={styles.guidelinesCard}>
        <View style={styles.guidelinesHeader}>
          <Ionicons name="shield-checkmark" size={24} color={Colors.primary} />
          <Text style={styles.guidelinesTitle}>Community Guidelines</Text>
        </View>
        <Text style={styles.guidelinesText}>
          • Be kind and supportive{'\n'}
          • Respect everyone's privacy{'\n'}
          • No medical advice without credentials{'\n'}
          • Keep conversations age-appropriate
        </Text>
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
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.error,
  },
  createPostCard: {
    marginHorizontal: 20,
    marginTop: -20,
    marginBottom: 20,
    ...Shadows.medium,
  },
  createPostHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 24,
  },
  postInput: {
    flex: 1,
    ...Typography.body,
    color: Colors.text,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.border,
    borderRadius: 20,
  },
  postActionText: {
    ...Typography.caption,
    color: Colors.text,
    marginLeft: 6,
    fontWeight: '600',
  },
  postButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    backgroundColor: Colors.primary,
    borderRadius: 20,
  },
  postButtonDisabled: {
    backgroundColor: Colors.border,
  },
  postButtonText: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: '600',
  },
  quickActionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  quickActionButton: {
    width: 120,
    height: 100,
    marginRight: 12,
    borderRadius: 16,
    overflow: 'hidden',
    ...Shadows.small,
  },
  quickActionGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionLabel: {
    ...Typography.caption,
    color: Colors.text,
    fontWeight: '600',
    marginTop: 8,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: Colors.surface,
    marginRight: 10,
    borderRadius: 20,
    ...Shadows.small,
  },
  filterButtonActive: {
    backgroundColor: Colors.primary + '10',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  filterText: {
    ...Typography.body,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  filterTextActive: {
    color: Colors.primary,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginHorizontal: 20,
    marginBottom: 16,
  },
  topicsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  topicButton: {
    marginRight: 12,
    borderRadius: 20,
    overflow: 'hidden',
  },
  topicGradient: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  topicText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  postCard: {
    marginHorizontal: 20,
    marginBottom: 16,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  postUser: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  postAvatarText: {
    fontSize: 24,
  },
  postUserInfo: {
    flex: 1,
  },
  postUserName: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  postUserNameText: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginRight: 6,
  },
  postMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 10,
  },
  userBadgeText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  postTime: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  postContent: {
    ...Typography.body,
    color: Colors.text,
    marginBottom: 16,
    lineHeight: 22,
  },
  postImageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  postImage: {
    width: '100%',
    height: 200,
  },
  postStats: {
    flexDirection: 'row',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginBottom: 16,
  },
  postStat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  postStatText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginLeft: 6,
  },
  postActionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  postActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  postActionText: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginLeft: 8,
  },
  guidelinesCard: {
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 30,
  },
  guidelinesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  guidelinesTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginLeft: 12,
  },
  guidelinesText: {
    ...Typography.body,
    color: Colors.text,
    lineHeight: 24,
  },
});

export default CommunityFeedScreen;