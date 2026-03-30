import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Download, ExternalLink } from 'lucide-react-native';
import { getApps, saveApps } from '../lib/storage';

const MOCK_STORE_APPS = [
  {
    id: 'u-you-plus',
    name: 'uYouPlus',
    bundleId: 'com.google.ios.youtube',
    version: '19.08.2',
    icon: 'https://raw.githubusercontent.com/qnblackcat/uYouPlus/main/uYouPlus/Assets.xcassets/AppIcon.appiconset/Icon-App-60x60%402x.png',
    description: 'YouTube with extra features: Adblock, PiP, etc.',
  },
  {
    id: 'instagram-rocket',
    name: 'Instagram Rocket',
    bundleId: 'com.burbn.instagram',
    version: '312.0.0',
    icon: 'https://cdn-icons-png.flaticon.com/512/174/174855.png',
    description: 'Enhanced Instagram experience.',
  },
  {
    id: 'spotify-plus-plus',
    name: 'Spotify++',
    bundleId: 'com.spotify.client',
    version: '8.9.10',
    icon: 'https://cdn-icons-png.flaticon.com/512/174/174868.png',
    description: 'Spotify with premium features unlocked.',
  },
  {
    id: 'delta-emulator',
    name: 'Delta',
    bundleId: 'com.rileytestut.Delta',
    version: '1.5',
    icon: 'https://deltaemulatorapp.com/wp-content/uploads/2021/01/Delta-Emulator-Icon.png',
    description: 'All-in-one emulator for Nintendo consoles.',
  }
];

export default function BrowseScreen() {
  const [search, setSearch] = useState('');
  const [installing, setInstalling] = useState<string | null>(null);

  const handleInstall = async (app: typeof MOCK_STORE_APPS[0]) => {
    setInstalling(app.id);
    
    // Simulate downloading and signing
    setTimeout(async () => {
      const currentApps = await getApps();
      if (currentApps.find(a => a.bundleId === app.bundleId)) {
        Alert.alert('Already Installed', 'This app is already sideloaded.');
        setInstalling(null);
        return;
      }

      const newApp = {
        ...app,
        daysRemaining: 7,
        installDate: new Date().toISOString(),
      };

      await saveApps([...currentApps, newApp]);
      setInstalling(null);
      Alert.alert('Success', `${app.name} has been installed successfully.`);
    }, 2500);
  };

  const filteredApps = MOCK_STORE_APPS.filter(app => 
    app.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.searchContainer}>
        <Search size={20} color="#8E8E93" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search apps..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#8E8E93"
        />
      </View>

      <FlatList
        data={filteredApps}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.appItem}>
            <Image source={{ uri: item.icon }} style={styles.appIcon} />
            <View style={styles.appInfo}>
              <Text style={styles.appName}>{item.name}</Text>
              <Text style={styles.appDesc} numberOfLines={2}>{item.description}</Text>
              <Text style={styles.appVersion}>v{item.version}</Text>
            </View>
            <TouchableOpacity 
              style={[styles.downloadButton, installing === item.id && styles.installingButton]}
              onPress={() => handleInstall(item)}
              disabled={installing !== null}
            >
              {installing === item.id ? (
                <Text style={styles.downloadButtonText}>Installing...</Text>
              ) : (
                <Download size={20} color="#007AFF" />
              )}
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 10,
    height: 44,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  listContent: {
    padding: 16,
  },
  appItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  appIcon: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginRight: 16,
  },
  appInfo: {
    flex: 1,
  },
  appName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  appDesc: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  appVersion: {
    fontSize: 11,
    color: '#007AFF',
    marginTop: 4,
    fontWeight: '500',
  },
  downloadButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  installingButton: {
    width: 90,
    borderRadius: 20,
  },
  downloadButtonText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '600',
  }
});
