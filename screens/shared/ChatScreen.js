import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components';
import { Colors, Typography, Shadows } from '../../constants/Theme';

const ChatScreen = () => {
  const [message, setMessage] = useState('');
  const [activeChat, setActiveChat] = useState('general');
  const scrollViewRef = useRef();

  const chats = [
    {
      id: 'general',
      name: 'General Support',
      type: 'group',
      members: 245,
      lastMessage: 'Welcome to our community!',
      time: '2 min ago',
      unread: 0,
      online: true,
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
    },
  ];

  const messages = {
    general: [
      {
        id: 1,
        sender: 'Moderator',
        message: 'Welcome to the General Support chat! Please be kind and respectful to everyone.',
        time: '10:00 AM',
        type: 'system',
      },
      {
        id: 2,
        sender: 'Maya',
        message: 'Hi everyone! How is everyone doing today?',
        time: '10:05 AM',
        type: 'received',
      },
      {
        id: 3,
        sender: 'Jordan',
        message: 'Doing well! Just finished my morning meds 💊',
        time: '10:07 AM',
        type: 'received',
      },
      {
        id: 4,
        sender: 'You',
        message: 'Good morning! Feeling positive today 😊',
        time: '10:10 AM',
        type: 'sent',
      },
      {
        id: 5,
        sender: 'Sarah (Mom)',
        message: 'Has anyone tried the new pain management app?',
        time: '10:15 AM',
        type: 'received',
      },
    ],
    parents: [
      {
        id: 1,
        sender: 'David (Dad)',
        message: 'Looking for school accommodation tips for my 8-year-old',
        time: '9:30 AM',
        type: 'received',
      },
      {
        id: 2,
        sender: 'Lisa (Mom)',
        message: 'We got a 504 plan that includes extra water breaks and rest periods',
        time: '9:45 AM',
        type: 'received',
      },
    ],
  };

  const quickReactions = ['👍', '❤️', '😊', '👏', '💪', '🎉'];

  const renderMessage = (msg) => {
    if (msg.type === 'system') {
      return (
        <View style={styles.systemMessage}>
          <Text style={styles.systemMessageText}>{msg.message}</Text>
          <Text style={styles.systemMessageTime}>{msg.time}</Text>
        </View>
      );
    }

    const isSent = msg.type === 'sent';
    
    return (
      <View style={[
        styles.messageContainer,
        isSent ? styles.sentContainer : styles.receivedContainer,
      ]}>
        {!isSent && (
          <Text style={styles.senderName}>{msg.sender}</Text>
        )}
        <View style={[
          styles.messageBubble,
          isSent ? styles.sentBubble : styles.receivedBubble,
        ]}>
          <Text style={[
            styles.messageText,
            isSent ? styles.sentText : styles.receivedText,
          ]}>
            {msg.message}
          </Text>
        </View>
        <View style={[
          styles.messageMeta,
          isSent && styles.sentMeta,
        ]}>
          <Text style={styles.messageTime}>{msg.time}</Text>
          {isSent && (
            <Ionicons name="checkmark-done" size={12} color={Colors.primary} />
          )}
        </View>
      </View>
    );
  };

  const handleSend = () => {
    if (message.trim()) {
      // In real app, this would send to backend
      setMessage('');
    }
  };

  const handleQuickReaction = (reaction) => {
    // Handle quick reaction
    console.log('Quick reaction:', reaction);
  };

  const renderChatItem = (chat) => {
    const isActive = activeChat === chat.id;
    
    return (
      <TouchableOpacity
        key={chat.id}
        style={[styles.chatItem, isActive && styles.activeChatItem]}
        onPress={() => setActiveChat(chat.id)}
      >
        <View style={styles.chatAvatar}>
          {chat.type === 'group' ? (
            <Ionicons name="people" size={24} color={Colors.surface} />
          ) : (
            <Text style={styles.privateAvatarText}>
              {chat.name.charAt(0)}
            </Text>
          )}
          {chat.online && <View style={styles.onlineIndicator} />}
        </View>
        <View style={styles.chatInfo}>
          <View style={styles.chatHeader}>
            <Text style={styles.chatName}>{chat.name}</Text>
            <Text style={styles.chatTime}>{chat.time}</Text>
          </View>
          <View style={styles.chatDetails}>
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
            <Text style={styles.memberCount}>{chat.members} members</Text>
          )}
          {chat.type === 'private' && (
            <Text style={styles.statusText}>{chat.status}</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.primary, Colors.primaryLight]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Messages</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton}>
              <Ionicons name="search" size={24} color={Colors.surface} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton}>
              <Ionicons name="add" size={24} color={Colors.surface} />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Chat List */}
        <View style={styles.chatList}>
          <Text style={styles.sectionTitle}>Recent Chats</Text>
          <ScrollView>
            {chats.map(renderChatItem)}
          </ScrollView>
        </View>

        {/* Chat Messages */}
        <View style={styles.chatArea}>
          {/* Chat Header */}
          <View style={styles.chatHeader}>
            {chats.find(c => c.id === activeChat) && (() => {
              const chat = chats.find(c => c.id === activeChat);
              return (
                <>
                  <View style={styles.currentChatInfo}>
                    <View style={styles.currentChatAvatar}>
                      {chat.type === 'group' ? (
                        <Ionicons name="people" size={24} color={Colors.surface} />
                      ) : (
                        <Text style={styles.currentAvatarText}>
                          {chat.name.charAt(0)}
                        </Text>
                      )}
                    </View>
                    <View>
                      <Text style={styles.currentChatName}>{chat.name}</Text>
                      <Text style={styles.currentChatStatus}>
                        {chat.type === 'group' 
                          ? `${chat.members} members • ${chat.online ? 'Online' : 'Offline'}`
                          : chat.status
                        }
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.chatHeaderButton}>
                    <Ionicons name="information-circle" size={24} color={Colors.primary} />
                  </TouchableOpacity>
                </>
              );
            })()}
          </View>

          {/* Messages */}
          <ScrollView 
            style={styles.messagesContainer}
            ref={scrollViewRef}
            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
          >
            {messages[activeChat]?.map(renderMessage) || (
              <View style={styles.noMessages}>
                <Ionicons name="chatbubble-ellipses" size={64} color={Colors.border} />
                <Text style={styles.noMessagesText}>No messages yet</Text>
                <Text style={styles.noMessagesSubtext}>Start the conversation!</Text>
              </View>
            )}
          </ScrollView>

          {/* Quick Reactions */}
          {messages[activeChat]?.length > 0 && (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.reactionsContainer}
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
          )}

          {/* Message Input */}
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.inputContainer}
          >
            <View style={styles.inputWrapper}>
              <TouchableOpacity style={styles.inputButton}>
                <Ionicons name="add" size={24} color={Colors.primary} />
              </TouchableOpacity>
              <TextInput
                style={styles.messageInput}
                placeholder="Type a message..."
                placeholderTextColor={Colors.textSecondary}
                value={message}
                onChangeText={setMessage}
                multiline
              />
              <TouchableOpacity style={styles.inputButton}>
                <Ionicons name="happy" size={24} color={Colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.sendButton, !message && styles.sendButtonDisabled]}
                onPress={handleSend}
                disabled={!message}
              >
                <Ionicons 
                  name="send" 
                  size={20} 
                  color={message ? Colors.surface : Colors.textSecondary} 
                />
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </View>
      </View>

      {/* Emergency Chat Button */}
      <TouchableOpacity 
        style={styles.emergencyChatButton}
        onPress={() => setActiveChat('emergency')}
      >
        <LinearGradient
          colors={[Colors.error, '#FF5252']}
          style={styles.emergencyChatGradient}
        >
          <Ionicons name="alert-circle" size={20} color={Colors.surface} />
          <Text style={styles.emergencyChatText}>Emergency Support</Text>
        </LinearGradient>
      </TouchableOpacity>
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
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.surface,
    fontSize: 28,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  chatList: {
    width: 300,
    backgroundColor: Colors.surface,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
    padding: 20,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.primaryDark,
    marginBottom: 20,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: Colors.background,
  },
  activeChatItem: {
    backgroundColor: Colors.primary + '10',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  chatAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
  },
  privateAvatarText: {
    ...Typography.h3,
    color: Colors.surface,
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
  chatInfo: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chatName: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  chatTime: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  chatDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    ...Typography.caption,
    color: Colors.textSecondary,
    flex: 1,
    marginRight: 8,
  },
  unreadMessage: {
    color: Colors.text,
    fontWeight: '600',
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadCount: {
    ...Typography.caption,
    color: Colors.surface,
    fontSize: 10,
    fontWeight: 'bold',
  },
  memberCount: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusText: {
    ...Typography.caption,
    color: Colors.success,
    marginTop: 2,
  },
  chatArea: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  currentChatInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentChatAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  currentAvatarText: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: 'bold',
  },
  currentChatName: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  currentChatStatus: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  chatHeaderButton: {
    padding: 8,
  },
  messagesContainer: {
    flex: 1,
    padding: 20,
  },
  systemMessage: {
    alignItems: 'center',
    marginBottom: 20,
  },
  systemMessageText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
    backgroundColor: Colors.border,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  systemMessageTime: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  messageContainer: {
    marginBottom: 16,
    maxWidth: '80%',
  },
  sentContainer: {
    alignSelf: 'flex-end',
  },
  receivedContainer: {
    alignSelf: 'flex-start',
  },
  senderName: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: 4,
    marginLeft: 8,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 20,
    ...Shadows.small,
  },
  sentBubble: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  receivedBubble: {
    backgroundColor: Colors.surface,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    ...Typography.body,
    lineHeight: 20,
  },
  sentText: {
    color: Colors.surface,
  },
  receivedText: {
    color: Colors.text,
  },
  messageMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  sentMeta: {
    justifyContent: 'flex-end',
  },
  messageTime: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginRight: 4,
  },
  noMessages: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  noMessagesText: {
    ...Typography.h3,
    color: Colors.textSecondary,
    marginTop: 16,
  },
  noMessagesSubtext: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  reactionsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  reactionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    ...Shadows.small,
  },
  reactionText: {
    fontSize: 20,
  },
  inputContainer: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    padding: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 25,
    paddingHorizontal: 12,
  },
  inputButton: {
    padding: 8,
  },
  messageInput: {
    flex: 1,
    ...Typography.body,
    color: Colors.text,
    paddingVertical: 12,
    paddingHorizontal: 8,
    maxHeight: 100,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  sendButtonDisabled: {
    backgroundColor: Colors.border,
  },
  emergencyChatButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    borderRadius: 25,
    overflow: 'hidden',
    ...Shadows.large,
  },
  emergencyChatGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  emergencyChatText: {
    ...Typography.body,
    color: Colors.surface,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default ChatScreen;