import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  StatusBar,
  TouchableOpacity,
  Platform,
} from 'react-native';
// 1. Install this: npm install react-native-safe-area-context lucide-react-native
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';

// --- Data & Constants ---
const BG_COLOR = '#0B0D14';
const CARD_BG = '#121620';
const ACCENT_BLUE = '#38BDF8';

interface TipItem {
  id: string;
  title: string;
  description: string;
  authorName: string;
  authorImage: string;
}

const TIPS_DATA: TipItem[] = Array(4)
  .fill({
    title: 'Watch The Ball Closely',
    description:
      'Keep your eyes on the ball from the bowler’s hand till it meets your bat. Timing starts with focus.',
    authorName: 'John Doe',
    authorImage: 'https://i.pravatar.cc/150?u=cricket',
  })
  .map((item, index) => ({ ...item, id: index.toString() }));

// --- Sub-Components ---
const TipCard = ({ item }: { item: TipItem }) => (
  <View style={styles.card}>
    <Text style={styles.quoteMark}>“</Text>
    <Text style={styles.tipTitle}>{item.title}</Text>
    <Text style={styles.tipDescription}>{item.description}</Text>

    <View style={styles.authorSection}>
      <Image source={{ uri: item.authorImage }} style={styles.avatar} />
      <Text style={styles.authorLabel}>
        by <Text style={styles.authorName}>{item.authorName}</Text>
      </Text>
    </View>
  </View>
);

// --- Main Content Component ---
const TipsList = () => {
  // 2. This hook detects the exact bottom spacing needed for the current device
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.flex, { backgroundColor: BG_COLOR }]}>
      <StatusBar barStyle="light-content" backgroundColor={BG_COLOR} />

      {/* Header - Manual padding to control top spacing perfectly */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity activeOpacity={0.7} style={styles.iconContainer}>
          <ArrowLeft color="#FFFFFF" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tips</Text>
        <View style={styles.iconContainer} />
      </View>

      <FlatList
        data={TIPS_DATA}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <TipCard item={item} />}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 20 }, // 3. Dynamic padding for the home indicator
        ]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

// --- App Entry Point ---
export default function App() {
  return (
    <SafeAreaProvider>
      <TipsList />
    </SafeAreaProvider>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 15,
  },
  iconContainer: {
    width: 40,
    alignItems: 'flex-start',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  quoteMark: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '900',
    lineHeight: 40,
    marginBottom: 4,
  },
  tipTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  tipDescription: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  authorSection: {
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#1E293B',
    marginBottom: 10,
  },
  authorLabel: {
    color: ACCENT_BLUE,
    fontSize: 14,
  },
  authorName: {
    fontWeight: '700',
  },
});
