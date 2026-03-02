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
  Platform,
} from 'react-native';
import { ArrowLeft, Search as SearchIcon } from 'lucide-react-native';

// --- 1. DATA TYPE (Define this to match your API) ---
interface Expert {
  id: string;
  name: string;
  role: string;
  image: string; // URL or local require
}

// --- 2. MOCK DATA (Swap this with your API response) ---
const EXPERT_DATA: Expert[] = [
  {
    id: '1',
    name: 'Mike Doe',
    role: 'Sports Expert',
    image: 'https://i.pravatar.cc/150?u=1',
  },
  {
    id: '2',
    name: 'Mike Doe',
    role: 'Sports Expert',
    image: 'https://i.pravatar.cc/150?u=2',
  },
  {
    id: '3',
    name: 'Mike Doe',
    role: 'Sports Expert',
    image: 'https://i.pravatar.cc/150?u=3',
  },
  {
    id: '4',
    name: 'Mike Doe',
    role: 'Sports Expert',
    image: 'https://i.pravatar.cc/150?u=4',
  },
  {
    id: '5',
    name: 'Mike Doe',
    role: 'Sports Expert',
    image: 'https://i.pravatar.cc/150?u=5',
  },
];

const SearchScreen = () => {
  const [search, setSearch] = useState('');

  // --- Render Component for List ---
  const renderItem = ({ item }: { item: Expert }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <View style={styles.infoContainer}>
        <Text style={styles.nameText}>{item.name}</Text>
        <Text style={styles.roleText}>{item.role}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft color="#FFFFFF" size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>Search</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search Input */}
      <View style={styles.searchBoxWrapper}>
        <View style={styles.searchBar}>
          <SearchIcon color="#94A3B8" size={20} style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            placeholder="Search expert and categories"
            placeholderTextColor="#4B5563"
            value={search}
            onChangeText={setSearch}
            selectionColor="#FFFFFF"
          />
        </View>
      </View>

      {/* List Section */}
      <View style={styles.listSection}>
        <Text style={styles.sectionHeader}>Recently Used</Text>

        <FlatList
          data={EXPERT_DATA}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
};

// --- 3. STYLES (Matching your Figma Design) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0C12', // Pure dark background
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
    letterSpacing: 0.5,
  },
  searchBoxWrapper: {
    paddingHorizontal: 20,
    marginTop: 15,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161A26', // Lighter container for search
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 52,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: { elevation: 3 },
    }),
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  listSection: {
    flex: 1,
    marginTop: 30,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 10, // Perfectly rounded corners as per your image
    backgroundColor: '#2D3142',
  },
  infoContainer: {
    marginLeft: 16,
  },
  nameText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  roleText: {
    color: '#6B7280', // Dimmer color for the role
    fontSize: 14,
    marginTop: 2,
  },
});

export default SearchScreen;
