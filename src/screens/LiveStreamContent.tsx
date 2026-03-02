import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
// Note: In CLI, run 'npm install react-native-safe-area-context'
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const ICONS = {
  mic: 'https://img.icons8.com/m_sharp/512/FFFFFF/microphone.png',
  video: 'https://img.icons8.com/m_sharp/512/FFFFFF/video-call.png',
  volume: 'https://img.icons8.com/m_sharp/512/FFFFFF/speaker.png',
  eye: 'https://img.icons8.com/m_sharp/512/FFFFFF/visible.png',
  camera: 'https://img.icons8.com/m_sharp/512/FFFFFF/camera.png',
  heart: 'https://img.icons8.com/m_sharp/512/FFFFFF/like--v1.png',
  send: 'https://img.icons8.com/m_sharp/512/FFFFFF/sent.png',
};

export const LiveStreamContent = () => {
  const [message, setMessage] = useState('');
  const insets = useSafeAreaInsets(); // Dynamically handles Notch and Bottom bar

  const chatMessages = [
    {
      id: '1',
      user: 'Jesaon Loyyed',
      text: 'Hello How ar you?',
      avatar: 'https://i.pravatar.cc/100?u=1',
    },
    {
      id: '2',
      user: 'Jesaon Loyyed',
      text: 'Hello How ar you?',
      avatar: 'https://i.pravatar.cc/100?u=2',
    },
    {
      id: '3',
      user: 'Jesaon Loyyed',
      text: 'Hello How ar you?',
      avatar: 'https://i.pravatar.cc/100?u=3',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {/* 1. BACKGROUND PHOTO - Stays at the bottom layer */}
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
        }}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

      {/* 2. OVERLAY CONTENT */}
      <View
        style={[
          styles.mainOverlay,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
      >
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <View style={styles.hostInfo}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?u=host' }}
                style={styles.hostAvatar}
              />
              <View style={styles.liveBadge}>
                <Text style={styles.liveText}>LIVE</Text>
              </View>
            </View>
            <View>
              <Text style={styles.hostName}>Sophia Carter</Text>
              <Text style={styles.hostCategory}>Tech</Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <View style={styles.viewerBadge}>
              <Image source={{ uri: ICONS.eye }} style={styles.eyeIcon} />
              <Text style={styles.viewerCount}>15</Text>
            </View>
            <TouchableOpacity style={styles.leaveButton}>
              <Text style={styles.leaveText}>Leave</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SIDEBAR (Right middle) */}
        <View style={styles.sidebar}>
          <TouchableOpacity style={styles.sidebarCircle}>
            <Image source={{ uri: ICONS.mic }} style={styles.iconImg} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.sidebarCircle}>
            <Image source={{ uri: ICONS.video }} style={styles.iconImg} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.sidebarCircle}>
            <Image source={{ uri: ICONS.volume }} style={styles.iconImg} />
          </TouchableOpacity>
        </View>

        {/* CHAT & INPUT SECTION (Pushed to bottom) */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.bottomSection}
        >
          {/* Comments List */}
          <FlatList
            data={chatMessages}
            keyExtractor={item => item.id}
            scrollEnabled={true}
            style={styles.chatList}
            contentContainerStyle={{ paddingBottom: 10 }}
            renderItem={({ item }) => (
              <View style={styles.chatBubble}>
                <Image
                  source={{ uri: item.avatar }}
                  style={styles.chatAvatar}
                />
                <View>
                  <Text style={styles.chatUser}>{item.user}</Text>
                  <Text style={styles.chatText}>{item.text}</Text>
                </View>
              </View>
            )}
          />

          {/* Message Input Row */}
          <View style={styles.inputRow}>
            <View style={styles.textInputWrap}>
              <Image source={{ uri: ICONS.camera }} style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="Write a message"
                placeholderTextColor="rgba(255,255,255,0.7)"
                value={message}
                onChangeText={setMessage}
              />
            </View>

            <TouchableOpacity style={styles.actionButton}>
              <Image source={{ uri: ICONS.heart }} style={styles.iconImg} />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Image source={{ uri: ICONS.send }} style={styles.iconImg} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </View>
  );
};

// Main Export
export default function App() {
  return (
    <SafeAreaProvider>
      <LiveStreamContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  mainOverlay: { flex: 1, justifyContent: 'space-between' },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    height: 60,
    alignItems: 'center',
  },
  hostInfo: { flexDirection: 'row', alignItems: 'center' },
  avatarContainer: { marginRight: 10 },
  hostAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  liveBadge: {
    position: 'absolute',
    bottom: -5,
    alignSelf: 'center',
    backgroundColor: '#FF0000',
    paddingHorizontal: 5,
    borderRadius: 4,
  },
  liveText: { color: 'white', fontSize: 9, fontWeight: '900' },
  hostName: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  hostCategory: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  viewerBadge: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
  },
  eyeIcon: { width: 14, height: 14, marginRight: 6 },
  viewerCount: { color: 'white', fontSize: 14, fontWeight: '500' },
  leaveButton: {
    backgroundColor: '#FF0000',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
  },
  leaveText: { color: 'white', fontWeight: 'bold' },

  // Sidebar
  sidebar: { position: 'absolute', right: 15, top: '20%', gap: 15 },
  sidebarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  iconImg: { width: 22, height: 22 },

  // Bottom Section (Chat + Input)
  bottomSection: { width: '100%', paddingHorizontal: 15 },
  chatList: { maxHeight: 180, marginBottom: 10 },
  chatBubble: { flexDirection: 'row', marginBottom: 15, alignItems: 'center' },
  chatAvatar: { width: 32, height: 32, borderRadius: 16, marginRight: 12 },
  chatUser: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  chatText: { color: 'rgba(255,255,255,0.85)', fontSize: 14 },

  // Input Row
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 5,
  },
  textInputWrap: {
    flex: 1,
    height: 54,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 27,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  inputIcon: { width: 22, height: 22, marginRight: 12 },
  inputField: { flex: 1, color: 'white', fontSize: 15 },
  actionButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#2CC1FF',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
  },
  badgeText: { color: 'white', fontSize: 11, fontWeight: 'bold' },
});
