import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  SafeAreaView,
  Keyboard,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const isLargeScreen = width > 768;

// Small helper (Android status bar)
const ANDROID_STATUSBAR = Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0;

const ChatScreen = () => {
  const [message, setMessage] = useState('');
  const [activeChat, setActiveChat] = useState('general');
  const [showChatList, setShowChatList] = useState(true);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const scrollViewRef = useRef(null);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const chats = useMemo(
    () => [
      {
        id: 'general',
        name: 'General Support',
        type: 'group',
        members: 245,
        lastMessage: 'Welcome to our community!',
        time: '2 min ago',
        unread: 0,
        online: true,
        avatar: '👥',
      },
      {
        id: 'parents',
        name: 'Parents Group',
        type: 'group',
        members: 89,
        lastMessage: 'School accommodation tips',
        time: '1 hour ago',
        unread: 3,
        online: true,
        avatar: '👨‍👩‍👧',
      },
      {
        id: 'kids',
        name: 'Kids Hangout',
        type: 'group',
        members: 156,
        lastMessage: 'Anyone want to play a game?',
        time: '30 min ago',
        unread: 0,
        online: true,
        avatar: '🎮',
      },
      {
        id: 'alex',
        name: 'Alex',
        type: 'private',
        status: 'Online',
        lastMessage: 'Feeling better today!',
        time: '10 min ago',
        unread: 1,
        online: true,
        avatar: '👦',
      },
      {
        id: 'dr_johnson',
        name: 'Dr. Johnson',
        type: 'private',
        status: 'Available until 5 PM',
        lastMessage: 'Remember your appointment tomorrow',
        time: '1 day ago',
        unread: 0,
        online: false,
        avatar: '👨‍⚕️',
      },
    ],
    []
  );

  const messages = useMemo(
    () => ({
      general: [
        {
          id: 1,
          sender: 'Moderator',
          message:
            'Welcome to the General Support chat! Please be kind and respectful to everyone.',
          time: '10:00 AM',
          type: 'system',
        },
        { id: 2, sender: 'Maya', message: 'Hi everyone! How is everyone doing today?', time: '10:05 AM', type: 'received', avatar: '👧' },
        { id: 3, sender: 'Jordan', message: 'Doing well! Just finished my morning meds 💊', time: '10:07 AM', type: 'received', avatar: '👦' },
        { id: 4, sender: 'You', message: 'Good morning! Feeling positive today 😊', time: '10:10 AM', type: 'sent' },
        { id: 5, sender: 'Sarah (Mom)', message: 'Has anyone tried the new pain management app?', time: '10:15 AM', type: 'received', avatar: '👩' },
      ],
      parents: [
        { id: 1, sender: 'David (Dad)', message: "Looking for school accommodation tips for my 8-year-old", time: '9:30 AM', type: 'received', avatar: '👨' },
        { id: 2, sender: 'Lisa (Mom)', message: 'We got a 504 plan that includes extra water breaks and rest periods', time: '9:45 AM', type: 'received', avatar: '👩' },
      ],
      kids: [],
      alex: [],
      dr_johnson: [],
    }),
    []
  );

  const quickReactions = useMemo(() => ['👍', '❤️', '😊', '👏', '💪', '🎉'], []);

  const currentChat = chats.find((c) => c.id === activeChat);

  const inChatView = isLargeScreen ? true : !showChatList;

  const renderMessage = (msg) => {
    if (msg.type === 'system') {
      return (
        <View key={msg.id} style={styles.systemMessage}>
          <View style={styles.systemMessageBubble}>
            <Ionicons name="information-circle" size={14} color="#6B7280" />
            <Text style={styles.systemMessageText}>{msg.message}</Text>
          </View>
          <Text style={styles.systemMessageTime}>{msg.time}</Text>
        </View>
      );
    }

    const isSent = msg.type === 'sent';

    return (
      <View
        key={msg.id}
        style={[
          styles.messageContainer,
          isSent ? styles.sentContainer : styles.receivedContainer,
        ]}
      >
        {!isSent && (
          <View style={styles.messageAvatarContainer}>
            <View style={styles.messageAvatar}>
              <Text style={styles.messageAvatarText}>{msg.avatar}</Text>
            </View>
          </View>
        )}

        <View style={styles.messageContent}>
          {!isSent && <Text style={styles.senderName}>{msg.sender}</Text>}
          <View style={[styles.messageBubble, isSent ? styles.sentBubble : styles.receivedBubble]}>
            <Text style={[styles.messageText, isSent ? styles.sentText : styles.receivedText]}>
              {msg.message}
            </Text>
          </View>
          <Text style={[styles.messageTime, isSent && styles.sentTime]}>
            {msg.time}
            {isSent && ' ✓✓'}
          </Text>
        </View>
      </View>
    );
  };

  const handleSend = () => {
    if (message.trim()) {
      setMessage('');
    }
  };

  const handleQuickReaction = (reaction) => {
    console.log('Quick reaction:', reaction);
  };

  const renderChatItem = (chat) => {
    const isActive = activeChat === chat.id;

    return (
      <TouchableOpacity
        key={chat.id}
        style={[styles.chatItem, isActive && styles.activeChatItem]}
        onPress={() => {
          setActiveChat(chat.id);
          if (!isLargeScreen) setShowChatList(false);
        }}
      >
        <View style={styles.chatAvatarWrapper}>
          <View style={[styles.chatAvatar, isActive && styles.activeChatAvatar]}>
            <Text style={[styles.chatAvatarText, isActive && { color: '#FFFFFF' }]}>{chat.avatar}</Text>
          </View>
          {chat.online && <View style={styles.onlineIndicator} />}
        </View>

        <View style={styles.chatInfo}>
          <View style={styles.chatTopRow}>
            <Text style={[styles.chatName, isActive && styles.activeChatName]} numberOfLines={1}>
              {chat.name}
            </Text>
            <Text style={styles.chatTime}>{chat.time}</Text>
          </View>

          <View style={styles.chatBottomRow}>
            <Text
              style={[styles.lastMessage, chat.unread > 0 && styles.unreadMessage]}
              numberOfLines={1}
            >
              {chat.lastMessage}
            </Text>
            {chat.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadCount}>{chat.unread}</Text>
              </View>
            )}
          </View>

          {chat.type === 'group' && (
            <Text style={styles.memberCount}>
              <Ionicons name="people" size={12} color="#9CA3AF" /> {chat.members} members
            </Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Single header (NO double-header on mobile) */}
        <LinearGradient colors={['#5B9FED', '#4A8ADB']} style={styles.header}>
          <View style={styles.headerContent}>
            {/* Left */}
            {!isLargeScreen && inChatView ? (
              <TouchableOpacity style={styles.headerIconBtn} onPress={() => setShowChatList(true)}>
                <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            ) : (
              <View style={styles.headerIconSpacer} />
            )}

            {/* Center (chat title is compact + truncates) */}
            <View style={styles.headerCenter}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                {inChatView ? currentChat?.name || 'Chat' : 'Messages'}
              </Text>
              {inChatView && (
                <Text style={styles.headerSubtitle} numberOfLines={1}>
                  {currentChat?.type === 'group'
                    ? `${currentChat?.members || 0} members • ${currentChat?.online ? 'Active now' : 'Offline'}`
                    : currentChat?.status || ''}
                </Text>
              )}
            </View>

            {/* Right actions */}
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.headerButton}>
                <Ionicons name="search-outline" size={22} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerButton}>
                <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Chat List */}
          {(isLargeScreen || showChatList) && (
            <View style={[styles.chatListContainer, !isLargeScreen && styles.chatListFullWidth]}>
              <View style={styles.chatListHeader}>
                <Text style={styles.sectionTitle}>Conversations</Text>
                <View style={styles.filterChips}>
                  <TouchableOpacity style={styles.filterChipActive}>
                    <Text style={styles.filterChipTextActive}>All</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.filterChip}>
                    <Text style={styles.filterChipText}>Groups</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.filterChip}>
                    <Text style={styles.filterChipText}>Direct</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <ScrollView style={styles.chatList} showsVerticalScrollIndicator={false}>
                {chats.map(renderChatItem)}
              </ScrollView>
            </View>
          )}

          {/* Chat Area */}
          {(isLargeScreen || !showChatList) && (
            <View style={styles.chatArea}>
              {/* Messages */}
              <ScrollView
                style={styles.messagesContainer}
                ref={scrollViewRef}
                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  padding: 20,
                  paddingBottom: 180, // space for input + emergency FAB + tab bar
                }}
              >
                {messages[activeChat]?.length > 0 ? (
                  <View>
                    {messages[activeChat].map(renderMessage)}
                  </View>
                ) : (
                  <View style={styles.noMessages}>
                    <View style={styles.noMessagesIcon}>
                      <Ionicons name="chatbubbles-outline" size={64} color="#D1D5DB" />
                    </View>
                    <Text style={styles.noMessagesText}>No messages yet</Text>
                    <Text style={styles.noMessagesSubtext}>
                      Start the conversation with {currentChat?.name}!
                    </Text>
                  </View>
                )}
              </ScrollView>

              {/* Quick Reactions */}
              {messages[activeChat]?.length > 0 && (
                <View style={styles.reactionsContainer}>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.reactionsContent}
                  >
                    {quickReactions.map((reaction, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.reactionButton}
                        onPress={() => handleQuickReaction(reaction)}
                      >
                        <Text style={styles.reactionText}>{reaction}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}

              {/* Message Input */}
              <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View style={styles.inputContainer}>
                  <View style={styles.inputWrapper}>
                    <TouchableOpacity style={styles.attachButton}>
                      <Ionicons name="add-circle" size={28} color="#5B9FED" />
                    </TouchableOpacity>

                    <TextInput
                      style={styles.messageInput}
                      placeholder="Type your message..."
                      placeholderTextColor="#9CA3AF"
                      value={message}
                      onChangeText={setMessage}
                      multiline
                    />

                    <TouchableOpacity style={styles.emojiButton}>
                      <Ionicons name="happy-outline" size={24} color="#6B7280" />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.sendButton, !message.trim() && styles.sendButtonDisabled]}
                      onPress={handleSend}
                      disabled={!message.trim()}
                    >
                      <LinearGradient
                        colors={
                          message.trim()
                            ? ['#5B9FED', '#4A8ADB']
                            : ['#E5E7EB', '#E5E7EB']
                        }
                        style={styles.sendButtonGradient}
                      >
                        <Ionicons
                          name="send"
                          size={18}
                          color={message.trim() ? '#FFFFFF' : '#9CA3AF'}
                        />
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              </KeyboardAvoidingView>

              {/* Emergency button FIX:
                  - Smaller floating FAB
                  - Sits ABOVE input + tab bar area
                  - Hides when keyboard is open (so it never blocks typing)
              */}
              {!keyboardVisible && (
                <TouchableOpacity
                  style={styles.emergencyFab}
                  onPress={() => {
                    // Example route or state switch:
                    // setActiveChat('emergency');
                    // if (!isLargeScreen) setShowChatList(false);
                    console.log('Emergency Support');
                  }}
                  activeOpacity={0.9}
                >
                  <LinearGradient colors={['#FF6B9D', '#FF4E7A']} style={styles.emergencyFabGrad}>
                    <Ionicons name="alert" size={18} color="#FFFFFF" />
                  </LinearGradient>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { flex: 1, backgroundColor: '#F5F7FA' },

  header: {
    paddingTop: ANDROID_STATUSBAR + 10,
    paddingBottom: 14,
    paddingHorizontal: 14,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  headerIconSpacer: { width: 40, height: 40 },
  headerCenter: { flex: 1, minWidth: 0 }, // IMPORTANT: allows title to truncate nicely
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  headerSubtitle: { marginTop: 2, fontSize: 12, color: '#EAF3FF', opacity: 0.95 },
  headerActions: { flexDirection: 'row', gap: 8 },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: { flex: 1, flexDirection: 'row' },

  chatListContainer: {
    width: isLargeScreen ? 360 : '100%',
    backgroundColor: '#FFFFFF',
    borderRightWidth: isLargeScreen ? 1 : 0,
    borderRightColor: '#E5E7EB',
  },
  chatListFullWidth: { width: '100%' },
  chatListHeader: { padding: 20, paddingBottom: 12 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1F2937', marginBottom: 16 },

  filterChips: { flexDirection: 'row', gap: 8 },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
  },
  filterChipActive: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#E8F2FF',
  },
  filterChipText: { fontSize: 13, fontWeight: '600', color: '#6B7280' },
  filterChipTextActive: { fontSize: 13, fontWeight: '600', color: '#5B9FED' },

  chatList: { flex: 1 },

  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  activeChatItem: { backgroundColor: '#F0F9FF', borderLeftWidth: 4, borderLeftColor: '#5B9FED' },

  chatAvatarWrapper: { position: 'relative', marginRight: 12 },
  chatAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E8F2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeChatAvatar: { backgroundColor: '#5B9FED' },
  chatAvatarText: { fontSize: 28 },

  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },

  chatInfo: { flex: 1 },
  chatTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  chatName: { flex: 1, fontSize: 15, fontWeight: '600', color: '#1F2937', marginRight: 8 },
  activeChatName: { color: '#5B9FED' },
  chatTime: { fontSize: 12, color: '#9CA3AF' },

  chatBottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  lastMessage: { flex: 1, fontSize: 13, color: '#6B7280', marginRight: 8 },
  unreadMessage: { fontWeight: '600', color: '#1F2937' },

  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#5B9FED',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadCount: { fontSize: 11, fontWeight: '700', color: '#FFFFFF' },
  memberCount: { fontSize: 12, color: '#9CA3AF' },

  chatArea: { flex: 1, backgroundColor: '#FFFFFF' },

  messagesContainer: { flex: 1, backgroundColor: '#F9FAFB' },

  systemMessage: { alignItems: 'center', marginBottom: 24 },
  systemMessageBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    maxWidth: '80%',
  },
  systemMessageText: { fontSize: 13, color: '#6B7280', textAlign: 'center', flex: 1 },
  systemMessageTime: { fontSize: 11, color: '#9CA3AF', marginTop: 6 },

  messageContainer: { flexDirection: 'row', marginBottom: 20, maxWidth: '85%' },
  sentContainer: { alignSelf: 'flex-end', flexDirection: 'row-reverse' },
  receivedContainer: { alignSelf: 'flex-start' },

  messageAvatarContainer: { marginRight: 8 },
  messageAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E8F2FF', alignItems: 'center', justifyContent: 'center' },
  messageAvatarText: { fontSize: 18 },

  messageContent: { flex: 1 },
  senderName: { fontSize: 13, fontWeight: '600', color: '#6B7280', marginBottom: 4, marginLeft: 2 },

  messageBubble: { paddingHorizontal: 16, paddingVertical: 12, borderRadius: 20 },
  sentBubble: { backgroundColor: '#5B9FED', borderBottomRightRadius: 4 },
  receivedBubble: { backgroundColor: '#FFFFFF', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#E5E7EB' },

  messageText: { fontSize: 15, lineHeight: 20 },
  sentText: { color: '#FFFFFF' },
  receivedText: { color: '#1F2937' },

  messageTime: { fontSize: 11, color: '#9CA3AF', marginTop: 4, marginLeft: 2 },
  sentTime: { textAlign: 'right', marginRight: 2 },

  noMessages: { alignItems: 'center', justifyContent: 'center', paddingVertical: 80 },
  noMessagesIcon: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  noMessagesText: { fontSize: 18, fontWeight: '600', color: '#6B7280', marginBottom: 8 },
  noMessagesSubtext: { fontSize: 14, color: '#9CA3AF' },

  reactionsContainer: { backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingVertical: 12 },
  reactionsContent: { paddingHorizontal: 20, gap: 8 },
  reactionButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#F9FAFB', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
  reactionText: { fontSize: 24 },

  inputContainer: { backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E5E7EB', paddingHorizontal: 20, paddingVertical: 16 },
  inputWrapper: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  attachButton: { paddingBottom: 8 },
  messageInput: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
    backgroundColor: '#F9FAFB',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emojiButton: { paddingBottom: 8 },
  sendButton: { borderRadius: 24, overflow: 'hidden' },
  sendButtonDisabled: { opacity: 1 },
  sendButtonGradient: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },

  // Emergency FAB: small + out of the way
  emergencyFab: {
    position: 'absolute',
    right: 18,
    bottom: 118, // sits above input and typical tab bar
    borderRadius: 999,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
  },
  emergencyFabGrad: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ChatScreen;
