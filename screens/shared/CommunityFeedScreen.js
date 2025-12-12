import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const { width } = Dimensions.get('window');

const CommunityFeedScreen = ({ navigation }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [newPost, setNewPost] = useState('');

  const filters = [
    { id: 'all', label: 'All Posts', icon: 'apps' },
    { id: 'kids', label: 'Kids', icon: 'happy' },
    { id: 'parents', label: 'Parents', icon: 'people' },
    { id: 'support', label: 'Support', icon: 'heart' },
    { id: 'achievements', label: 'Wins', icon: 'trophy' },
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

  const quickActions = [
    { icon: 'heart', label: 'Send Support', color: '#FF6B9D', gradient: ['#FF6B9D', '#FFA8C5'] },
    { icon: 'trophy', label: 'Share Win', color: '#FFB84D', gradient: ['#FFB84D', '#FFD88D'] },
    { icon: 'help-circle', label: 'Ask Question', color: '#5B9FED', gradient: ['#5B9FED', '#8BBFFF'] },
    { icon: 'people', label: 'Find Friends', color: '#6BCF7F', gradient: ['#6BCF7F', '#9EE0AB'] },
  ];

  const renderUserBadge = (role) => {
    switch(role) {
      case 'kid': 
        return { 
          color: '#5B9FED', 
          bgColor: '#E8F2FF',
          label: 'Kid' 
        };
      case 'parent': 
        return { 
          color: '#9C6ADE', 
          bgColor: '#F3EDFF',
          label: 'Parent' 
        };
      case 'expert': 
        return { 
          color: '#FFB84D', 
          bgColor: '#FFF4E6',
          label: 'Expert' 
        };
      default: 
        return { 
          color: Colors.textSecondary, 
          bgColor: Colors.border,
          label: 'Member' 
        };
    }
  };

  const handleLike = (postId) => {
    console.log('Liked post:', postId);
  };

  const handleComment = (postId) => {
    navigation.navigate('Comments', { postId });
  };

  const handleShare = (postId) => {
    console.log('Shared post:', postId);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#5B9FED', '#4A8ADB']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Community</Text>
            <Text style={styles.headerSubtitle}>Together we're stronger 💙</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <View style={styles.notificationIcon}>
              <Ionicons name="notifications-outline" size={26} color={Colors.surface} />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>3</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Create Post Card */}
      <Card style={styles.createPostCard}>
        <View style={styles.createPostHeader}>
          <View style={styles.userAvatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.postInput}
              placeholder="Share your thoughts with the community..."
              placeholderTextColor="#9CA3AF"
              value={newPost}
              onChangeText={setNewPost}
              multiline
            />
          </View>
        </View>
        
        <View style={styles.postActionsRow}>
          <TouchableOpacity style={styles.mediaActionButton}>
            <View style={styles.mediaIconCircle}>
              <Ionicons name="image-outline" size={20} color="#5B9FED" />
            </View>
            <Text style={styles.mediaActionText}>Photo</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.mediaActionButton}>
            <View style={styles.mediaIconCircle}>
              <Ionicons name="happy-outline" size={20} color="#FFB84D" />
            </View>
            <Text style={styles.mediaActionText}>Feeling</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.mediaActionButton}>
            <View style={styles.mediaIconCircle}>
              <Ionicons name="fitness-outline" size={20} color="#6BCF7F" />
            </View>
            <Text style={styles.mediaActionText}>Health</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.postSubmitButton, !newPost && styles.postSubmitButtonDisabled]}
          disabled={!newPost}
        >
          <LinearGradient
            colors={newPost ? ['#5B9FED', '#4A8ADB'] : ['#D1D5DB', '#D1D5DB']}
            style={styles.postSubmitGradient}
          >
            <Text style={[styles.postSubmitText, !newPost && styles.postSubmitTextDisabled]}>
              Share Post
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </Card>

      {/* Quick Actions */}
      <View style={styles.quickActionsSection}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity key={index} style={styles.quickActionCard}>
              <LinearGradient
                colors={action.gradient}
                style={styles.quickActionGradient}
              >
                <View style={styles.quickActionIconContainer}>
                  <Ionicons name={action.icon} size={28} color="#FFFFFF" />
                </View>
              </LinearGradient>
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filtersSection}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContainer}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterChip,
                activeFilter === filter.id && styles.filterChipActive,
              ]}
              onPress={() => setActiveFilter(filter.id)}
            >
              <Ionicons 
                name={filter.icon} 
                size={18} 
                color={activeFilter === filter.id ? '#FFFFFF' : '#5B9FED'} 
              />
              <Text style={[
                styles.filterText,
                activeFilter === filter.id && styles.filterTextActive,
              ]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Posts Feed */}
      <View style={styles.postsSection}>
        <Text style={styles.sectionTitle}>Recent Posts</Text>
        {posts.map((post) => {
          const badge = renderUserBadge(post.user.role);
          
          return (
            <Card key={post.id} style={styles.postCard}>
              {/* Post Header */}
              <View style={styles.postHeader}>
                <View style={styles.postUserSection}>
                  <View style={styles.postAvatarContainer}>
                    <Text style={styles.postAvatarEmoji}>{post.user.avatar}</Text>
                  </View>
                  <View style={styles.postUserInfo}>
                    <View style={styles.postUserNameRow}>
                      <Text style={styles.postUserName}>{post.user.name}</Text>
                      {post.user.verified && (
                        <Ionicons name="checkmark-circle" size={16} color="#5B9FED" />
                      )}
                      <View style={[styles.roleBadge, { backgroundColor: badge.bgColor }]}>
                        <Text style={[styles.roleBadgeText, { color: badge.color }]}>
                          {badge.label}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.postTimestamp}>{post.timestamp}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.postMenuButton}>
                  <Ionicons name="ellipsis-horizontal" size={20} color="#A0A0A0" />
                </TouchableOpacity>
              </View>

              {/* Post Content */}
              <Text style={styles.postContentText}>{post.content}</Text>

              {/* Post Image */}
              {post.image && (
                <View style={styles.postImageWrapper}>
                  <Image
                    source={{ uri: post.image }}
                    style={styles.postImage}
                    resizeMode="cover"
                  />
                </View>
              )}

              {/* Engagement Stats */}
              <View style={styles.engagementBar}>
                <View style={styles.engagementLeft}>
                  <View style={styles.reactionBubble}>
                    <Ionicons name="heart" size={14} color="#FFFFFF" />
                  </View>
                  <Text style={styles.engagementText}>{post.likes} likes</Text>
                </View>
                <Text style={styles.engagementText}>
                  {post.comments} comments · {post.shares} shares
                </Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtonsRow}>
                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleLike(post.id)}
                >
                  <Ionicons 
                    name={post.liked ? 'heart' : 'heart-outline'} 
                    size={22} 
                    color={post.liked ? '#FF6B9D' : '#6B7280'} 
                  />
                  <Text style={[
                    styles.actionButtonText,
                    post.liked && styles.actionButtonTextActive
                  ]}>
                    Like
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleComment(post.id)}
                >
                  <Ionicons name="chatbubble-outline" size={22} color="#6B7280" />
                  <Text style={styles.actionButtonText}>Comment</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.actionButton}
                  onPress={() => handleShare(post.id)}
                >
                  <Ionicons name="share-social-outline" size={22} color="#6B7280" />
                  <Text style={styles.actionButtonText}>Share</Text>
                </TouchableOpacity>
              </View>
            </Card>
          );
        })}
      </View>

      {/* Community Guidelines */}
      <Card style={styles.guidelinesCard}>
        <View style={styles.guidelinesHeader}>
          <View style={styles.guidelinesIconCircle}>
            <Ionicons name="shield-checkmark" size={24} color="#5B9FED" />
          </View>
          <Text style={styles.guidelinesTitle}>Community Guidelines</Text>
        </View>
        <View style={styles.guidelinesContent}>
          <GuidelineItem icon="checkmark-circle" text="Be kind and supportive to everyone" />
          <GuidelineItem icon="checkmark-circle" text="Respect everyone's privacy" />
          <GuidelineItem icon="checkmark-circle" text="Share experiences, not medical advice" />
          <GuidelineItem icon="checkmark-circle" text="Keep it family-friendly" />
        </View>
      </Card>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
};

const GuidelineItem = ({ icon, text }) => (
  <View style={styles.guidelineItem}>
    <Ionicons name={icon} size={18} color="#6BCF7F" />
    <Text style={styles.guidelineText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.95,
  },
  notificationButton: {
    marginLeft: 16,
  },
  notificationIcon: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FF6B9D',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#5B9FED',
  },
  notificationBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  createPostCard: {
    marginHorizontal: 20,
    marginTop: -20,
    marginBottom: 24,
    padding: 16,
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
    backgroundColor: '#E8F2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 24,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  postInput: {
    fontSize: 15,
    color: '#1F2937',
    minHeight: 60,
    textAlignVertical: 'top',
  },
  postActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  mediaActionButton: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  mediaIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    borderWidth: 1.5,
    borderColor: '#E0F2FE',
  },
  mediaActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  postSubmitButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  postSubmitButtonDisabled: {
    opacity: 1,
  },
  postSubmitGradient: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  postSubmitText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  postSubmitTextDisabled: {
    color: '#9CA3AF',
  },
  quickActionsSection: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    width: (width - 56) / 2,
    alignItems: 'center',
  },
  quickActionGradient: {
    width: '100%',
    aspectRatio: 1.5,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    textAlign: 'center',
  },
  filtersSection: {
    marginBottom: 24,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    gap: 10,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#E8F2FF',
    gap: 6,
  },
  filterChipActive: {
    backgroundColor: '#5B9FED',
    borderColor: '#5B9FED',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#5B9FED',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  postsSection: {
    paddingHorizontal: 20,
  },
  postCard: {
    marginBottom: 16,
    padding: 16,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  postUserSection: {
    flexDirection: 'row',
    flex: 1,
  },
  postAvatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8F2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  postAvatarEmoji: {
    fontSize: 24,
  },
  postUserInfo: {
    flex: 1,
  },
  postUserNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  postUserName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  roleBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  postTimestamp: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  postMenuButton: {
    padding: 4,
  },
  postContentText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
    marginBottom: 12,
  },
  postImageWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 220,
  },
  engagementBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginBottom: 8,
  },
  engagementLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reactionBubble: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B9D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  engagementText: {
    fontSize: 13,
    color: '#6B7280',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 4,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 6,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  actionButtonTextActive: {
    color: '#FF6B9D',
  },
  guidelinesCard: {
    marginHorizontal: 20,
    marginTop: 8,
    padding: 20,
    backgroundColor: '#F0F9FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  guidelinesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  guidelinesIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  guidelinesTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  guidelinesContent: {
    gap: 12,
  },
  guidelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  guidelineText: {
    flex: 1,
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  bottomSpacer: {
    height: 30,
  },
});

export default CommunityFeedScreen;