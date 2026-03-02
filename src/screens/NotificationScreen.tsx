import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { ArrowLeft, Search as SearchIcon } from 'lucide-react-native';

// --- Types ---
interface NotificationItem {
  id: string;
  type: 'reminder' | 'confirmed' | 'admin';
  title: string;
  description: string;
  timeAgo: string;
}

interface SectionData {
  title: string;
  data: NotificationItem[];
}

const DATA: SectionData[] = [
  {
    title: 'Today',
    data: [
      {
        id: '1',
        type: 'reminder',
        title: 'Upcoming Booking Reminder',
        description:
          'Your expert booking john Doe is tomorrow, Sep 23rd at 10:00.',
        timeAgo: '2 min ago',
      },
      {
        id: '2',
        type: 'reminder',
        title: 'Upcoming Booking Reminder',
        description:
          'Your expert booking john Doe is tomorrow, Sep 23rd at 10:00.',
        timeAgo: '2 min ago',
      },
      {
        id: '3',
        type: 'confirmed',
        title: 'Booking Confirmed!',
        description:
          'Your booking for John Doe on Sep 28th at 19:00 is confirmed.',
        timeAgo: '2 min ago',
      },
    ],
  },
  {
    title: 'Yesterday',
    data: [
      {
        id: '4',
        type: 'admin',
        title: 'ADMIN NOTIFICATIONS',
        description: 'Venue maintenance on 10th Oct – some courts unavailable.',
        timeAgo: '2 min ago',
      },
      {
        id: '3',
        type: 'admin',
        title: 'ADMIN NOTIFICATIONS',
        description: 'Venue maintenance on 10th Oct – some courts unavailable.',
        timeAgo: '2 min ago',
      },
    ],
  },
];

const NotificationCard = ({ item }: { item: NotificationItem }) => {
  const getIconUrl = (type: string) => {
    if (type === 'reminder')
      return 'https://img.icons8.com/ios-filled/50/a3e635/alarm-clock.png';
    if (type === 'confirmed')
      return 'https://img.icons8.com/ios-filled/50/22c55e/checkmark.png';
    return 'https://img.icons8.com/ios-filled/50/f87171/alarm-clock.png';
  };

  const getIconBgColor = (type: string) => {
    if (type === 'reminder') return '#364a1d';
    if (type === 'confirmed') return '#144a26';
    return '#4a1d1d';
  };

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: getIconBgColor(item.type) },
        ]}
      >
        <Image source={{ uri: getIconUrl(item.type) }} style={styles.icon} />
      </View>
      <View style={styles.textContainer}>
        <Text
          style={[styles.cardTitle, item.type === 'admin' && styles.adminTitle]}
        >
          {item.title}
        </Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
        <Text style={styles.timeAgo}>{item.timeAgo}</Text>
      </View>
    </TouchableOpacity>
  );
};

const NotificationsScreen = () => {
  const [search, setSearch] = useState('');

  return (
    <View style={styles.mainWrapper}>
      {/* This ensures the status bar is the exact same color as the app background.
        'translucent' on Android allows the view to go under the bar.
      */}
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0A0C12"
        translucent={false}
      />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <ArrowLeft color="#FFFFFF" size={24} />
          </TouchableOpacity>
          <Text style={styles.title}>Notifications</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Search Input */}
        <View style={styles.searchBoxWrapper}>
          <View style={styles.searchBar}>
            <SearchIcon color="#94A3B8" size={20} style={styles.searchIcon} />
            <TextInput
              style={styles.input}
              placeholder="Search notifications..."
              placeholderTextColor="#4B5563"
              value={search}
              onChangeText={setSearch}
              selectionColor="#FFFFFF"
            />
          </View>
        </View>

        {/* List Content */}
        <FlatList
          data={DATA}
          keyExtractor={item => item.title}
          renderItem={({ item }) => (
            <View style={styles.sectionWrapper}>
              <Text style={styles.sectionHeader}>{item.title}</Text>
              {item.data
                .filter(n =>
                  n.title.toLowerCase().includes(search.toLowerCase()),
                )
                .map(notification => (
                  <NotificationCard key={notification.id} item={notification} />
                ))}
            </View>
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: '#0A0C12', // Pure Dark Background for whole screen
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 60,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  searchBoxWrapper: {
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 5,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161A26',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 52,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  sectionWrapper: {
    marginTop: 20,
  },
  sectionHeader: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#161B22',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 12,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    width: 20,
    height: 20,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  adminTitle: {
    textTransform: 'uppercase',
  },
  cardDescription: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 18,
  },
  timeAgo: {
    color: '#4B5563',
    fontSize: 12,
    marginTop: 8,
  },
});

export default NotificationsScreen;
