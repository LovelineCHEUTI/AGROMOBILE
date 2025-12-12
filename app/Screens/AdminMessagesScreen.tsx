import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

// ============================================
// ADMIN MESSAGES PAGE
// ============================================
export default function AdminMessages() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [searchText, setSearchText] = useState('');

  const conversations = [
    {
      id: 1,
      name: 'Marie Ngoro',
      role: 'Customer',
      lastMessage: 'Bonjour, à quelle heure la livraison?',
      time: '10:15',
      unread: 2,
      online: true,
      avatar: 'MN',
      messages: [
        {
          id: 1,
          text: "Bonjour! Nous livrons aujourd'hui entre 10h et 19h",
          sender: 'admin',
          time: '10:15',
        },
        {
          id: 2,
          text: 'Serez-vous là vers 18h?',
          sender: 'user',
          time: '10:50',
        },
      ],
    },
    {
      id: 2,
      name: 'Njoya Farm',
      role: 'Farmer',
      lastMessage: 'Les produits sont prêts pour la livraison',
      time: '09:45',
      unread: 0,
      online: false,
      avatar: 'NF',
      messages: [
        {
          id: 1,
          text: 'Les produits sont prêts',
          sender: 'user',
          time: '09:45',
        },
      ],
    },
    {
      id: 3,
      name: 'Sandra Fosso',
      role: 'Customer',
      lastMessage: 'Merci beaucoup pour la livraison rapide!',
      time: 'Yesterday',
      unread: 1,
      online: true,
      avatar: 'SF',
      messages: [
        {
          id: 1,
          text: 'Merci beaucoup!',
          sender: 'user',
          time: 'Yesterday',
        },
      ],
    },
    {
      id: 4,
      name: 'Express Delivery CIV',
      role: 'Delivery Agency',
      lastMessage: 'Nous avons reçu 5 nouvelles commandes',
      time: '2 days ago',
      unread: 0,
      online: false,
      avatar: 'ED',
      messages: [],
    },
    {
      id: 5,
      name: 'Jean Kamga',
      role: 'Customer',
      lastMessage: 'Pouvez-vous vérifier le statut de ma commande?',
      time: '3 days ago',
      unread: 0,
      online: false,
      avatar: 'JK',
      messages: [],
    },
  ];

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const sendMessage = () => {
    if (messageText.trim() && selectedChat) {
      // Logic to send message would go here
      setMessageText('');
      alert('Message sent!');
    }
  };

  // Conversations List View
  if (!selectedChat) {
    return (
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>💬 Messages</Text>
            <Text style={styles.headerSubtitle}>
              Communicate with users and delivery agencies
            </Text>
          </View>
        </View>

        {/* Search Box */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search conversations..."
            placeholderTextColor="#7F8C8D"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Conversations List */}
        <ScrollView style={styles.conversationsList}>
          {filteredConversations.map((conv) => (
            <TouchableOpacity
              key={conv.id}
              style={styles.conversationItem}
              onPress={() => setSelectedChat(conv)}
            >
              <View
                style={[
                  styles.conversationAvatar,
                  conv.online && styles.avatarOnline,
                ]}
              >
                <Text style={styles.avatarText}>{conv.avatar}</Text>
                {conv.online && <View style={styles.onlineDot} />}
              </View>

              <View style={styles.conversationContent}>
                <View style={styles.conversationHeader}>
                  <Text style={styles.conversationName}>{conv.name}</Text>
                  <Text style={styles.conversationTime}>{conv.time}</Text>
                </View>
                <Text style={styles.conversationRole}>{conv.role}</Text>
                <Text style={styles.conversationMessage} numberOfLines={1}>
                  {conv.lastMessage}
                </Text>
              </View>

              {conv.unread > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>{conv.unread}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Chat View
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Chat Header */}
        <View style={styles.chatHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedChat(null)}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.chatHeaderInfo}>
            <Text style={styles.chatUserName}>{selectedChat.name}</Text>
            <View style={styles.chatUserStatus}>
              <Text
                style={[
                  styles.onlineIndicator,
                  { color: selectedChat.online ? '#2E7D32' : '#7F8C8D' },
                ]}
              >
                ●
              </Text>
              <Text style={styles.chatStatusText}>
                {selectedChat.online ? 'Online' : 'Offline'}
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.chatAction}>
            <Text style={styles.chatActionIcon}>📞</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.chatAction}>
            <Text style={styles.chatActionIcon}>📹</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.chatAction}>
            <Text style={styles.chatActionIcon}>ℹ️</Text>
          </TouchableOpacity>
        </View>

        {/* Messages Area */}
        <ScrollView style={styles.messagesArea}>
          {selectedChat.messages.length > 0 ? (
            selectedChat.messages.map((msg) => (
              <View
                key={msg.id}
                style={[
                  styles.messageBubble,
                  msg.sender === 'admin'
                    ? styles.messageSent
                    : styles.messageReceived,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    msg.sender === 'admin' && styles.messageTextSent,
                  ]}
                >
                  {msg.text}
                </Text>
                <Text
                  style={[
                    styles.messageTime,
                    msg.sender === 'admin' && styles.messageTimeSent,
                  ]}
                >
                  {msg.time}
                </Text>
              </View>
            ))
          ) : (
            <View style={styles.noMessages}>
              <Text style={styles.noMessagesIcon}>💬</Text>
              <Text style={styles.noMessagesText}>No messages yet</Text>
              <Text style={styles.noMessagesSubtext}>
                Start the conversation by sending a message
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Message Input */}
        <View style={styles.messageInputContainer}>
          <TouchableOpacity style={styles.attachButton}>
            <Text style={styles.attachButtonText}>📎</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.messageInput}
            value={messageText}
            onChangeText={setMessageText}
            placeholder="Type your message..."
            placeholderTextColor="#7F8C8D"
            multiline
          />

          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendButtonText}>✈️</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ============================================
// STYLES
// ============================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  // Header
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
  },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#2C3E50',
  },

  // Conversations List
  conversationsList: {
    flex: 1,
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  conversationAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1976D2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
  },
  avatarOnline: {
    borderWidth: 3,
    borderColor: '#2E7D32',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#2E7D32',
    borderWidth: 2,
    borderColor: '#fff',
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  conversationName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2C3E50',
  },
  conversationTime: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  conversationRole: {
    fontSize: 12,
    color: '#1976D2',
    marginBottom: 4,
  },
  conversationMessage: {
    fontSize: 13,
    color: '#7F8C8D',
  },
  unreadBadge: {
    backgroundColor: '#D32F2F',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginLeft: 8,
  },
  unreadText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },

  // Chat View
  chatContainer: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    marginRight: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: '#1976D2',
    fontWeight: '600',
  },
  chatHeaderInfo: {
    flex: 1,
  },
  chatUserName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 2,
  },
  chatUserStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlineIndicator: {
    fontSize: 12,
    marginRight: 4,
  },
  chatStatusText: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  chatAction: {
    marginLeft: 12,
  },
  chatActionIcon: {
    fontSize: 24,
  },

  // Messages Area
  messagesArea: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F5F7FA',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  messageReceived: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  messageSent: {
    alignSelf: 'flex-end',
    backgroundColor: '#1976D2',
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 14,
    color: '#2C3E50',
    marginBottom: 4,
    lineHeight: 20,
  },
  messageTextSent: {
    color: '#fff',
  },
  messageTime: {
    fontSize: 11,
    color: '#7F8C8D',
    textAlign: 'right',
  },
  messageTimeSent: {
    color: 'rgba(255,255,255,0.8)',
  },

  // No Messages
  noMessages: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  noMessagesIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  noMessagesText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  noMessagesSubtext: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
  },

  // Message Input
  messageInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  attachButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  attachButtonText: {
    fontSize: 20,
  },
  messageInput: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#2C3E50',
    marginRight: 8,
    maxHeight: 100,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1976D2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonText: {
    fontSize: 20,
  },
});